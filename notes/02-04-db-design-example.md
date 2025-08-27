# DB DESIGN & PLANNING

## 1. Determining the purpose of the database

1. Need to store user information like name, dob, gender, address , phone number etc. to display user profile to self and other followers
2. Need to store user identity (auth) info like username, email, hashedPassword to authenticate users
3. Need to store tweets of all users
4. Need to store tweet interactions such as likes, comments, retweets etc.
5. Need to store users followers and following

## 2. Finding and organizing the required information

1. FirstName, LastName
2. Date of Birth
3. Gender
4. Address
5. PhoneNumber
6. Email
7. UserName
8. HashedPassword
9. TweetID
10. TweetContent
11. TweetAuthor
12. TweetLikeCount
13. RetweetCount
14. RetweetOf
15. CommentID
16. CommentAuthor
17. CommentedOnTweet
18. CommentContent
19. ReplyToComment
20. LikedBy
21. TweetLiked
22. Followers : []
23. Follows: : []

## 3. Dividing the information into tables

1. Users
    1. UserID (AutoInc) [PK]
    2. FirstName, LastName NOT NULL
    3. Date of Birth NOT NULL
    4. Gender NULLABLE
    5. Address NULLABLE
    6. PhoneNumber !UNIQUE NULLABLE
    7. CreatedAt DEFAULT NOW
2. Auth
    1. UserID : ref (Users.UserID) [FK]
    2. UserName !UNIQUE
    3. Email : !UNIQUE
    4. HashedPassword
    5. isAdmin DEFAULT FALSE
    6. failedLoginCount DEFAULT 0
3. Tweets
    1. TweetID [PK]
    2. UserID : ref (Users.UserID)
    3. TweetContent NOT NULL
    4. RetweetOf ref(Tweets.TweetID) DEFAULT NULL
    5. CreatedAt DEFAULT NOW
4. Likes
    1. TweetID : ref(Tweets.TweetID)
    2. UserID : ref(Users.UserID)
    3. CreatedAt DEFAULT NOW
    PRIMARY KEY: TweetID + UserID
5. Comments
    1. CommentID [PK]
    2. Author : ref(Users.UserID)
    3. Content NOT NULL
    4. TweetID : ref(Tweets.TweetID) NULLABLE IF REPLY COMMENT
    5. ReplyTo : ref(Comments.CommentID) NULLABLE
    IF TOP LEVEL COMMENT
    6. CreatedAt : DEFAULT NOW

6. Follows (A->B)
    1. FolloweeID : ref(Users.UserID)
    2. FollowerID : ref(Users.UserID)
    3. CreatedAt DEFAULT NOW
    PRIMARY KEY: FolloweeID + FollowerID
