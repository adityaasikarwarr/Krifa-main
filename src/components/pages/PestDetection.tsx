import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Camera,
  Upload,
  X,
  AlertTriangle,
  CheckCircle,
  Bug,
  Leaf,
  Thermometer,
  Droplets,
  Zap,
  RefreshCw,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner";

interface DetectionResult {
  disease: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  treatment: string[];
  preventive: string[];
  affectedArea: number;
}

interface PestDetectionResult {
  pest: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  treatment: string[];
  preventive: string[];
  population: number;
}

const PestDetection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [detectionResults, setDetectionResults] = useState<{
    diseases: DetectionResult[];
    pests: PestDetectionResult[];
    overallHealth: number;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setAnalysisComplete(false);
        setDetectionResults(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = () => {
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    setSelectedImage(null);
    setAnalysisComplete(false);
    setDetectionResults(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setAnalysisComplete(false);

    try {
      // Simulate AI analysis delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Mock AI analysis results (in real implementation, this would call an AI service)
      const mockResults = {
        diseases: [
          {
            disease: "Early Blight",
            confidence: 87,
            severity: 'medium' as const,
            description: "Fungal disease causing dark spots on leaves",
            treatment: [
              "Apply copper-based fungicide",
              "Remove affected leaves",
              "Improve air circulation"
            ],
            preventive: [
              "Plant resistant varieties",
              "Avoid overhead watering",
              "Crop rotation"
            ],
            affectedArea: 23
          }
        ],
        pests: [
          {
            pest: "Aphids",
            confidence: 92,
            severity: 'high' as const,
            description: "Small sap-sucking insects causing leaf curling",
            treatment: [
              "Apply neem oil spray",
              "Introduce ladybugs",
              "Use insecticidal soap"
            ],
            preventive: [
              "Plant companion plants",
              "Regular monitoring",
              "Maintain plant health"
            ],
            population: 45
          }
        ],
        overallHealth: 68
      };

      setDetectionResults(mockResults);
      setAnalysisComplete(true);
      toast.success("Analysis complete! Review the results below.");
    } catch (error) {
      toast.error("Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
      case 'high': return AlertTriangle;
      case 'medium': return AlertCircle;
      case 'low': return CheckCircle;
      default: return CheckCircle;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Pest & Disease Detection</h1>
          <p className="text-muted-foreground">Upload crop images for instant AI-powered analysis</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Image Upload Section */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Camera className="h-5 w-5 text-primary" />
              <span>Crop Image Analysis</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!selectedImage ? (
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">Upload Crop Image</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Take a clear photo of your crop leaves, stems, or fruits for accurate analysis
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  <Button onClick={handleCameraCapture} className="flex items-center space-x-2">
                    <Camera className="h-4 w-4" />
                    <span>Take Photo</span>
                  </Button>
                  <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Image
                  </Button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={selectedImage}
                    alt="Crop for analysis"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={removeImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {!analysisComplete && (
                  <Button
                    onClick={analyzeImage}
                    disabled={isAnalyzing}
                    className="w-full"
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Analyzing Image...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        Analyze with AI
                      </>
                    )}
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analysis Results */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bug className="h-5 w-5 text-primary" />
              <span>Analysis Results</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!selectedImage ? (
              <div className="text-center py-8">
                <Leaf className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Upload an image to see analysis results</p>
              </div>
            ) : !analysisComplete ? (
              <div className="text-center py-8">
                <RefreshCw className="h-12 w-12 text-muted-foreground mx-auto mb-4 animate-spin" />
                <p className="text-muted-foreground">Waiting for image analysis...</p>
              </div>
            ) : detectionResults ? (
              <div className="space-y-6">
                {/* Overall Health Score */}
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {detectionResults.overallHealth}%
                  </div>
                  <p className="text-sm text-muted-foreground">Overall Plant Health</p>
                  <Progress value={detectionResults.overallHealth} className="mt-2" />
                </div>

                {/* Diseases Detected */}
                {detectionResults.diseases.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground flex items-center space-x-2">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <span>Diseases Detected</span>
                    </h4>
                    {detectionResults.diseases.map((disease, index) => {
                      const SeverityIcon = getSeverityIcon(disease.severity);
                      return (
                        <Alert key={index} className="border-destructive/20">
                          <SeverityIcon className="h-4 w-4" />
                          <AlertDescription className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{disease.disease}</span>
                              <Badge variant={getSeverityColor(disease.severity)}>
                                {disease.severity}
                              </Badge>
                            </div>
                            <p className="text-sm">{disease.description}</p>
                            <div className="text-xs text-muted-foreground">
                              Confidence: {disease.confidence}% • Affected Area: {disease.affectedArea}%
                            </div>
                          </AlertDescription>
                        </Alert>
                      );
                    })}
                  </div>
                )}

                {/* Pests Detected */}
                {detectionResults.pests.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground flex items-center space-x-2">
                      <Bug className="h-4 w-4 text-destructive" />
                      <span>Pests Detected</span>
                    </h4>
                    {detectionResults.pests.map((pest, index) => {
                      const SeverityIcon = getSeverityIcon(pest.severity);
                      return (
                        <Alert key={index} className="border-destructive/20">
                          <SeverityIcon className="h-4 w-4" />
                          <AlertDescription className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{pest.pest}</span>
                              <Badge variant={getSeverityColor(pest.severity)}>
                                {pest.severity}
                              </Badge>
                            </div>
                            <p className="text-sm">{pest.description}</p>
                            <div className="text-xs text-muted-foreground">
                              Confidence: {pest.confidence}% • Population: {pest.population}/plant
                            </div>
                          </AlertDescription>
                        </Alert>
                      );
                    })}
                  </div>
                )}

                {/* Recommendations */}
                {(detectionResults.diseases.length > 0 || detectionResults.pests.length > 0) && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground">Recommended Actions</h4>
                    <div className="space-y-2">
                      {detectionResults.diseases[0]?.treatment.map((treatment, index) => (
                        <div key={index} className="flex items-start space-x-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                          <span>{treatment}</span>
                        </div>
                      ))}
                      {detectionResults.pests[0]?.treatment.map((treatment, index) => (
                        <div key={index} className="flex items-start space-x-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                          <span>{treatment}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Analysis failed. Please try again.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tips Section */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Photography Tips for Better Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-medium text-primary">1</span>
              </div>
              <div>
                <p className="font-medium">Good Lighting</p>
                <p className="text-sm text-muted-foreground">Take photos in natural daylight, avoiding direct sunlight</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-medium text-primary">2</span>
              </div>
              <div>
                <p className="font-medium">Clear Focus</p>
                <p className="text-sm text-muted-foreground">Ensure the affected area is in focus and clearly visible</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-medium text-primary">3</span>
              </div>
              <div>
                <p className="font-medium">Multiple Angles</p>
                <p className="text-sm text-muted-foreground">Capture from different angles to show the full extent</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-medium text-primary">4</span>
              </div>
              <div>
                <p className="font-medium">Close-up Shots</p>
                <p className="text-sm text-muted-foreground">Get close enough to see details but not too close to blur</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PestDetection;