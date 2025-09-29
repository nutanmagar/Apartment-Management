import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Button, 
  Card, 
  CardContent, 
  CardHeader, 
  Avatar, 
  IconButton, 
  TextField,
  Grid,
  Chip,
  Badge
} from '@mui/material';
import { Add, Comment, Image, Poll, ArrowBack } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const FeedPage = () => {
  const [posts, setPosts] = useState([]);
  const [sortOrder, setSortOrder] = useState('latest');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPostType, setSelectedPostType] = useState('message');
  const [newPostContent, setNewPostContent] = useState('');
  const [newImage, setNewImage] = useState(null);
  const [newPollOptions, setNewPollOptions] = useState(['', '']);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    const initialPosts = [
      {
        id: 1,
        author: 'Secretary',
        content: 'Monthly maintenance due by 5th of this month',
        timestamp: new Date(),
        type: 'notice',
        comments: [],
        isSecretary: true
      },
      {
        id: 2,
        author: 'Shyam Bhosale',
        content: 'Has anyone seen the missing package?',
        timestamp: new Date(Date.now() - 86400000),
        type: 'message',
        comments: [
          { author: 'Anjali Mehta', content: 'Check with security', timestamp: new Date() }
        ],
        isSecretary: false
      }
    ];
    setPosts(initialPosts);
  }, []);

  const handleSortToggle = () => {
    setSortOrder(prev => prev === 'latest' ? 'old' : 'latest');
    setPosts(prev => [...prev].reverse());
  };

  const handleCreatePost = () => {
    const newPost = {
      id: posts.length + 1,
      author: 'You',
      content: newPostContent,
      timestamp: new Date(),
      type: selectedPostType,
      comments: [],
      isSecretary: false
    };

    setPosts(prev => sortOrder === 'latest' ? [newPost, ...prev] : [...prev, newPost]);
    setNewPostContent('');
    setIsModalOpen(false);
  };

  const handleAddComment = (postId) => {
    if (!newComment) return;

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, {
            author: 'You',
            content: newComment,
            timestamp: new Date()
          }]
        };
      }
      return post;
    }));
    setNewComment('');
  };

  return (
    <div style={{
      padding: '40px 20px',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, rgb(220, 196, 246), rgb(122, 100, 161))',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <Container maxWidth="md">
        {/* Header with Back Button and Title */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '30px',
          backgroundColor: '#fff',
          padding: '16px 24px',
          borderRadius: '16px',
          boxShadow: '0 6px 20px rgba(80, 0, 200, 0.08)'
        }}>
          <Link to="/user-homepage" style={{ textDecoration: 'none', color: '#5e5e5e' }}>
            <ArrowBack fontSize="medium" />
          </Link>
          <Typography variant="h4" style={{ flex: 1, textAlign: 'center', color: '#333', marginRight: '30px' }}>
            Community Feed
          </Typography>
          <Button variant="contained" onClick={handleSortToggle}>
            Sort: {sortOrder === 'latest' ? 'Latest' : 'Oldest'}
          </Button>
        </div>

        {/* Create Post Floating Button */}
        <IconButton 
          color="primary" 
          style={{ position: 'fixed', bottom: 30, right: 30, backgroundColor: '#fff', boxShadow: '0 4px 10px rgba(0,0,0,0.2)' }}
          onClick={() => setIsModalOpen(true)}
        >
          <Badge color="secondary" overlap="circular">
            <Add fontSize="large" />
          </Badge>
        </IconButton>

        {/* Create Post Modal */}
        {isModalOpen && (
          <Card style={{ position: 'fixed', bottom: 90, right: 30, width: 400, zIndex: 1000, borderRadius: '20px', boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <IconButton onClick={() => setSelectedPostType('message')}>
                      <Comment color={selectedPostType === 'message' ? 'primary' : 'inherit'} />
                    </IconButton>
                    <IconButton onClick={() => setSelectedPostType('image')}>
                      <Image color={selectedPostType === 'image' ? 'primary' : 'inherit'} />
                    </IconButton>
                    <IconButton onClick={() => setSelectedPostType('poll')}>
                      <Poll color={selectedPostType === 'poll' ? 'primary' : 'inherit'} />
                    </IconButton>
                  </div>
                </Grid>

                <Grid item xs={12}>
                  {selectedPostType === 'message' && (
                    <TextField
                      multiline
                      fullWidth
                      rows={4}
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      placeholder="Write your message..."
                    />
                  )}

                  {selectedPostType === 'image' && (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setNewImage(e.target.files[0])}
                      style={{ marginTop: 10 }}
                    />
                  )}

                  {selectedPostType === 'poll' && (
                    <div>
                      {newPollOptions.map((option, index) => (
                        <TextField
                          key={index}
                          fullWidth
                          value={option}
                          onChange={(e) => {
                            const newOptions = [...newPollOptions];
                            newOptions[index] = e.target.value;
                            setNewPollOptions(newOptions);
                          }}
                          placeholder={`Option ${index + 1}`}
                          style={{ marginBottom: 8 }}
                        />
                      ))}
                      <Button onClick={() => setNewPollOptions([...newPollOptions, ''])}>
                        Add Option
                      </Button>
                    </div>
                  )}
                </Grid>

                <Grid item xs={12}>
                  <Button variant="contained" color="primary" onClick={handleCreatePost}>
                    Post
                  </Button>
                  <Button style={{ marginLeft: 10 }} onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}

        {/* Posts List */}
        {posts.map(post => (
          <Card 
            key={post.id} 
            style={{ 
              marginBottom: 20, 
              border: post.isSecretary ? '2px solid #6a0dad' : 'none',
              borderRadius: '16px',
              boxShadow: '0 6px 15px rgba(0,0,0,0.1)'
            }}
          >
            <CardHeader
              avatar={<Avatar>{post.author[0]}</Avatar>}
              title={post.author}
              subheader={post.timestamp.toLocaleDateString()}
              action={post.isSecretary && <Chip label="Secretary" color="primary" size="small" />}
            />

            <CardContent>
              {post.type === 'image' ? (
                <img src={post.content} alt="Post" style={{ maxWidth: '100%', borderRadius: '8px' }} />
              ) : (
                <Typography style={{ color: '#333' }}>{post.content}</Typography>
              )}

              {/* Comments */}
              <div style={{ marginTop: 20 }}>
                {post.comments.map((comment, index) => (
                  <div key={index} style={{ marginLeft: 20, marginTop: 10 }}>
                    <Typography variant="caption" style={{ color: '#555' }}>
                      <strong>{comment.author}:</strong> {comment.content}
                    </Typography>
                  </div>
                ))}

                {/* Add Comment */}
                <div style={{ display: 'flex', marginTop: 10 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                  <Button onClick={() => handleAddComment(post.id)}>Post</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </Container>
    </div>
  );
};

export default FeedPage;
