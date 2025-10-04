import { useState } from "react";
import { MessageSquare, ThumbsUp, MessageCircle, Share, User, Calendar, TrendingUp, Users, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Community = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    category: "General",
    tags: ""
  });

  const categories = [
    { id: "all", label: "All Posts", count: 156 },
    { id: "crop-advice", label: "Crop Advice", count: 45 },
    { id: "pest-control", label: "Pest Control", count: 32 },
    { id: "equipment", label: "Equipment", count: 28 },
    { id: "market-tips", label: "Market Tips", count: 23 },
    { id: "sustainable", label: "Sustainable Farming", count: 18 },
    { id: "general", label: "General Discussion", count: 10 }
  ];

  const posts = [
    {
      id: 1,
      title: "Best practices for tomato cultivation in Maharashtra",
      content: "I've been growing tomatoes for 5 years and have some tips to share about soil preparation, irrigation, and pest management...",
      author: "Rajesh Kumar",
      avatar: "/api/placeholder/32/32",
      category: "Crop Advice",
      tags: ["Tomatoes", "Maharashtra", "Soil Health"],
      likes: 24,
      comments: 8,
      shares: 3,
      timeAgo: "2 hours ago",
      isLiked: false,
      isFollowing: true
    },
    {
      id: 2,
      title: "Organic pest control methods that actually work",
      content: "After trying various chemical pesticides, I switched to organic methods. Here are the most effective ones I've found...",
      author: "Priya Sharma",
      avatar: "/api/placeholder/32/32",
      category: "Pest Control",
      tags: ["Organic", "Pest Control", "Sustainable"],
      likes: 31,
      comments: 12,
      shares: 7,
      timeAgo: "4 hours ago",
      isLiked: true,
      isFollowing: false
    },
    {
      id: 3,
      title: "Market prices for wheat are rising - what do you think?",
      content: "I've noticed wheat prices have increased by 15% in the last week. Is this a good time to sell stored grain?",
      author: "Amit Patel",
      avatar: "/api/placeholder/32/32",
      category: "Market Tips",
      tags: ["Wheat", "Market Prices", "Trading"],
      likes: 18,
      comments: 15,
      shares: 5,
      timeAgo: "6 hours ago",
      isLiked: false,
      isFollowing: false
    },
    {
      id: 4,
      title: "Solar irrigation pumps - worth the investment?",
      content: "I'm considering switching to solar-powered irrigation pumps. Has anyone made this transition? What's the ROI?",
      author: "Sunita Desai",
      avatar: "/api/placeholder/32/32",
      category: "Equipment",
      tags: ["Solar", "Irrigation", "Investment"],
      likes: 22,
      comments: 9,
      shares: 4,
      timeAgo: "1 day ago",
      isLiked: true,
      isFollowing: true
    }
  ];

  const experts = [
    {
      id: 1,
      name: "Dr. Ramesh Gupta",
      specialty: "Soil Science",
      experience: "15 years",
      rating: 4.9,
      consultations: 234,
      avatar: "/api/placeholder/40/40",
      available: true
    },
    {
      id: 2,
      name: "Prof. Meera Singh",
      specialty: "Crop Pathology",
      experience: "12 years",
      rating: 4.8,
      consultations: 189,
      avatar: "/api/placeholder/40/40",
      available: false
    },
    {
      id: 3,
      name: "Mr. Vijay Kumar",
      specialty: "Agricultural Economics",
      experience: "20 years",
      rating: 4.7,
      consultations: 156,
      avatar: "/api/placeholder/40/40",
      available: true
    }
  ];

  const successStories = [
    {
      id: 1,
      farmer: "Suresh Reddy",
      title: "From 2 to 15 acres through smart farming",
      summary: "Started with traditional methods, now uses precision farming to manage 15 acres profitably.",
      improvement: "+300% yield increase",
      image: "/api/placeholder/200/150",
      likes: 45
    },
    {
      id: 2,
      farmer: "Kavita Joshi",
      title: "Organic farming success story",
      summary: "Transitioned to organic farming and now exports to international markets.",
      improvement: "Premium pricing +40%",
      image: "/api/placeholder/200/150",
      likes: 38
    }
  ];

  const handleCreatePost = () => {
    if (!newPost.title || !newPost.content) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // In a real app, this would save to backend
    toast.success("Post created successfully!");
    setIsCreatePostOpen(false);
    setNewPost({
      title: "",
      content: "",
      category: "General",
      tags: ""
    });
  };

  const handleLike = (postId: number) => {
    // In a real app, this would update the like count
    toast.success("Post liked!");
  };

  const handleFollow = (postId: number) => {
    // In a real app, this would follow/unfollow the user
    toast.success("User followed!");
  };

  const filteredPosts = selectedCategory === "all"
    ? posts
    : posts.filter(post => post.category.toLowerCase().replace(" ", "-") === selectedCategory);

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Community Forum</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Connect with fellow farmers and share knowledge</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Dialog open={isCreatePostOpen} onOpenChange={setIsCreatePostOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto h-10 sm:h-9 touch-manipulation">
                <Plus className="h-4 w-4 mr-2" />
                Create Post
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[95vw] max-w-2xl mx-auto max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Post</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Post Title</Label>
                  <Input
                    id="title"
                    value={newPost.title}
                    onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter your post title"
                    className="h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={newPost.category}
                    onChange={(e) => setNewPost(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full p-2 border border-border rounded-md h-10"
                  >
                    <option value="General">General Discussion</option>
                    <option value="Crop Advice">Crop Advice</option>
                    <option value="Pest Control">Pest Control</option>
                    <option value="Equipment">Equipment</option>
                    <option value="Market Tips">Market Tips</option>
                    <option value="Sustainable">Sustainable Farming</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    value={newPost.content}
                    onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="Share your thoughts, experiences, or ask questions..."
                    rows={6}
                    className="resize-none"
                  />
                </div>
                <div>
                  <Label htmlFor="tags">Tags (optional)</Label>
                  <Input
                    id="tags"
                    value={newPost.tags}
                    onChange={(e) => setNewPost(prev => ({ ...prev, tags: e.target.value }))}
                    placeholder="Add tags separated by commas"
                    className="h-10"
                  />
                </div>
                <div className="flex flex-col space-y-2 sm:flex-row sm:justify-end sm:space-y-0 sm:space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsCreatePostOpen(false)} className="w-full sm:w-auto h-10 touch-manipulation">
                    Cancel
                  </Button>
                  <Button onClick={handleCreatePost} className="w-full sm:w-auto h-10 touch-manipulation">
                    Post
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card className="bg-primary/10 border-primary/20 hover:shadow-md transition-shadow">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg sm:text-2xl font-bold text-primary truncate">2,847</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Active Farmers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-success/10 border-success/20 hover:shadow-md transition-shadow">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-success/20 rounded-full flex items-center justify-center flex-shrink-0">
                <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5 text-success" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg sm:text-2xl font-bold text-success truncate">1,256</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Total Posts</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-warning/10 border-warning/20 hover:shadow-md transition-shadow">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-warning/20 rounded-full flex items-center justify-center flex-shrink-0">
                <ThumbsUp className="h-4 w-4 sm:h-5 sm:w-5 text-warning-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg sm:text-2xl font-bold text-warning-foreground truncate">8,934</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Likes Given</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-accent/10 border-accent/20 hover:shadow-md transition-shadow">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-accent-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg sm:text-2xl font-bold text-accent-foreground truncate">156</p>
                <p className="text-xs sm:text-sm text-muted-foreground">This Week</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="forum" className="space-y-4 sm:space-y-6">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-2 md:grid-cols-4 h-auto p-1">
          <TabsTrigger value="forum" className="text-xs sm:text-sm py-2 px-1 sm:px-3">Discussion Forum</TabsTrigger>
          <TabsTrigger value="experts" className="text-xs sm:text-sm py-2 px-1 sm:px-3">Expert Consultations</TabsTrigger>
          <TabsTrigger value="stories" className="text-xs sm:text-sm py-2 px-1 sm:px-3">Success Stories</TabsTrigger>
          <TabsTrigger value="events" className="text-xs sm:text-sm py-2 px-1 sm:px-3">Events & Workshops</TabsTrigger>
        </TabsList>

        <TabsContent value="forum" className="space-y-4 sm:space-y-6">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 pb-2 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center space-x-2 h-8 px-3 text-xs sm:text-sm touch-manipulation flex-shrink-0"
              >
                <span className="truncate">{category.label}</span>
                <Badge variant="secondary" className="text-xs flex-shrink-0">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>

          {/* Posts */}
          <div className="space-y-3 sm:space-y-4">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="shadow-soft border-border hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start space-y-3 sm:space-y-0 sm:space-x-4">
                    <Avatar className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 mx-auto sm:mx-0">
                      <AvatarImage src={post.avatar} />
                      <AvatarFallback>
                        <User className="h-5 w-5 sm:h-6 sm:w-6" />
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 space-y-3 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between space-y-2 sm:space-y-0">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-foreground text-base sm:text-lg leading-tight">{post.title}</h4>
                          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground mt-1">
                            <span className="truncate">{post.author}</span>
                            <span className="hidden sm:inline">•</span>
                            <span className="truncate">{post.timeAgo}</span>
                            <span className="hidden sm:inline">•</span>
                            <Badge variant="outline" className="text-xs flex-shrink-0">
                              {post.category}
                            </Badge>
                          </div>
                        </div>
                        {!post.isFollowing && (
                          <Button variant="outline" size="sm" onClick={() => handleFollow(post.id)} className="h-8 px-3 text-xs sm:text-sm touch-manipulation flex-shrink-0">
                            Follow
                          </Button>
                        )}
                      </div>

                      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">{post.content}</p>

                      <div className="flex flex-wrap gap-1">
                        {post.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-3 border-t space-y-3 sm:space-y-0">
                        <div className="flex items-center justify-center sm:justify-start space-x-4 sm:space-x-6">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleLike(post.id)}
                            className={`flex items-center space-x-1 h-8 px-2 sm:px-3 touch-manipulation ${
                              post.isLiked ? 'text-primary' : 'text-muted-foreground'
                            }`}
                          >
                            <ThumbsUp className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span className="text-xs sm:text-sm">{post.likes}</span>
                          </Button>

                          <Button variant="ghost" size="sm" className="flex items-center space-x-1 h-8 px-2 sm:px-3 text-muted-foreground touch-manipulation">
                            <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span className="text-xs sm:text-sm">{post.comments}</span>
                          </Button>

                          <Button variant="ghost" size="sm" className="flex items-center space-x-1 h-8 px-2 sm:px-3 text-muted-foreground touch-manipulation">
                            <Share className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span className="text-xs sm:text-sm">{post.shares}</span>
                          </Button>
                        </div>

                        <Button variant="outline" size="sm" className="h-8 px-3 text-xs sm:text-sm touch-manipulation w-full sm:w-auto">
                          Read More
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="experts" className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {experts.map((expert) => (
              <Card key={expert.id} className="shadow-soft border-border hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
                    <Avatar className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
                      <AvatarImage src={expert.avatar} />
                      <AvatarFallback>
                        <User className="h-6 w-6 sm:h-8 sm:w-8" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground text-sm sm:text-base truncate">{expert.name}</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground truncate">{expert.specialty}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant={expert.available ? "default" : "secondary"} className="text-xs">
                          {expert.available ? "Available" : "Busy"}
                        </Badge>
                        <span className="text-xs text-muted-foreground truncate">{expert.experience}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 sm:space-y-3 mb-4">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span>Rating</span>
                      <span className="font-medium">{expert.rating} ⭐</span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span>Consultations</span>
                      <span className="font-medium">{expert.consultations}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button className="flex-1 h-9 sm:h-10 touch-manipulation text-sm" disabled={!expert.available}>
                      Book Consultation
                    </Button>
                    <Button variant="outline" size="icon" className="h-9 w-9 sm:h-10 sm:w-10 touch-manipulation">
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="stories" className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {successStories.map((story) => (
              <Card key={story.id} className="shadow-soft border-border overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-video bg-muted">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 space-y-2 sm:space-y-0">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground text-base sm:text-lg leading-tight mb-1">{story.title}</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground truncate">by {story.farmer}</p>
                    </div>
                    <Badge variant="default" className="text-xs flex-shrink-0 w-fit">
                      {story.improvement}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">{story.summary}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <ThumbsUp className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="text-xs sm:text-sm">{story.likes} likes</span>
                    </div>
                    <Button variant="outline" size="sm" className="h-8 px-3 text-xs sm:text-sm touch-manipulation">
                      Read Full Story
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="events" className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center space-x-3 mb-3 sm:mb-4">
                  <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-base sm:text-lg leading-tight">Organic Farming Workshop</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">Learn sustainable farming techniques</p>
                  </div>
                </div>
                <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm mb-4">
                  <p><strong>Date:</strong> January 25, 2025</p>
                  <p><strong>Time:</strong> 10:00 AM - 4:00 PM</p>
                  <p><strong>Location:</strong> Agricultural College, Nashik</p>
                  <p><strong>Fee:</strong> ₹500 (includes lunch)</p>
                </div>
                <Button className="w-full h-9 sm:h-10 touch-manipulation text-sm">
                  Register Now
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-success/10 to-success/5 border-success/20 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center space-x-3 mb-3 sm:mb-4">
                  <Users className="h-6 w-6 sm:h-8 sm:w-8 text-success flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-base sm:text-lg leading-tight">Farmers Meetup</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">Network with fellow farmers</p>
                  </div>
                </div>
                <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm mb-4">
                  <p><strong>Date:</strong> February 8, 2025</p>
                  <p><strong>Time:</strong> 2:00 PM - 6:00 PM</p>
                  <p><strong>Location:</strong> Community Center, Pune</p>
                  <p><strong>Fee:</strong> Free</p>
                </div>
                <Button className="w-full h-9 sm:h-10 touch-manipulation text-sm" variant="outline">
                  Join Event
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-warning/10 to-warning/5 border-warning/20 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center space-x-3 mb-3 sm:mb-4">
                  <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-warning-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-base sm:text-lg leading-tight">Market Trends Seminar</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">Understand current market dynamics</p>
                  </div>
                </div>
                <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm mb-4">
                  <p><strong>Date:</strong> February 15, 2025</p>
                  <p><strong>Time:</strong> 9:00 AM - 1:00 PM</p>
                  <p><strong>Location:</strong> Online Webinar</p>
                  <p><strong>Fee:</strong> ₹200</p>
                </div>
                <Button className="w-full h-9 sm:h-10 touch-manipulation text-sm" variant="outline">
                  Register
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-accent/10 to-accent/5 border-accent/20 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center space-x-3 mb-3 sm:mb-4">
                  <MessageSquare className="h-6 w-6 sm:h-8 sm:w-8 text-accent-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-base sm:text-lg leading-tight">Q&A Session with Experts</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">Get answers to your farming questions</p>
                  </div>
                </div>
                <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm mb-4">
                  <p><strong>Date:</strong> Every Wednesday</p>
                  <p><strong>Time:</strong> 3:00 PM - 5:00 PM</p>
                  <p><strong>Location:</strong> Online</p>
                  <p><strong>Fee:</strong> Free</p>
                </div>
                <Button className="w-full h-9 sm:h-10 touch-manipulation text-sm" variant="outline">
                  Join Next Session
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Community;
