
# Waterfall model

Requirement
     ----> Design
           -------->Development
                  --------Testing
                         --------Development
                                ----------Maintainance



# Monolith
everything in one file
dev speed
code repo
scalability
deployment
Tech Stack


# MicroServices
every code is in different files and independent to each other
fault isolation ->  less
Testing
Ownership
Maintainence
Rewamps
Debugging
Dev Experience

# DevTinder features
1-> create an account
2->login
3->create your profile
4->feed page -> explore developers on the website
5->send the connection request
6->see our matches
7->see the request we have sent/receive
8->update your profile

# Tech Planning

we wil be making two microservices ->frontend and backend

# LLD( LOW LEVEL DESIGN)
1-> DB DESIGN
  USER--------------->
                     1->firstname
                     2->lastname
                     3->emailId
                     4->password
                     5->age
                     6->gender

      ------------------>
      connection Request
        -> from userID
        ->to userName
        status->pending,accepted,reject,ignore

2-> API DEVELOPMENT {Rest API}

a->post/signup
b->POST/login
c->GET->/profile
d->POST/profile
e->PATCH/profile
f->POST->sendRequest
g->POST->reviewRequest
h->POST/send Request
i->GET/requests
GET/connections
 


 






