## tokenizes: tokens

```
length 123502, sha256 1136688768f8387d
name[0,10] .[10,11] name[11,16] =[17,18] function[19,27] ([28,29] name[29,33] )[33,34] {[35,36] var[37,40] name[41,43] =[44,45] name[46,50] ,[50,51] name[52,54] =[55,56] name[57,61] ,[61,62] name[63,6
…
26524] name[26525,26530] =[26531,26532] name[26533,26537] ;[26537,26538] return[26539,26545] name[26546,26548] +/-[26549,26550] name[26551,26556] ;[26556,26557] }[26558,26559] ;[26559,26560] end=26561
```

## parses: tree

```
length 338395, sha256 dff1d4df0aefeb5f
Program[0,26561] sourceType="module"
  body: ExpressionStatement[0,26560]
    expression: AssignmentExpression[0,26559] operator="="
      left: MemberExpression[0,16]
        object: Identifier[0,10]
…
nStatement[26539,26557]
            argument: BinaryExpression[26546,26556] operator="+"
              left: Identifier[26546,26548] name="v0"
              right: Identifier[26551,26556] name="v1971"
```

## prints {"mode":"beautify"}: code

```
length 30506, sha256 87545e5dec5f799e
globalThis.total = function (seed) {
  var v0 = seed,
  v1 = seed,
  v2 = seed,
  v3 = seed,
  v4 = seed,
  v5 = seed,
  v6 = seed,
  v7 = seed,
  v8 = seed,
  v9 = seed,
  v10 = seed,
  v11 = seed,
 
…

  v1961 = seed,
  v1962 = seed,
  v1963 = seed,
  v1964 = seed,
  v1965 = seed,
  v1966 = seed,
  v1967 = seed,
  v1968 = seed,
  v1969 = seed,
  v1970 = seed,
  v1971 = seed;
  return v0 + v1971;
};
```

## prints {"mode":"minify"}: code

```
length 20635, sha256 f79073efea6dc640
globalThis.total=function(seed){var v0=seed,v1=seed,v2=seed,v3=seed,v4=seed,v5=seed,v6=seed,v7=seed,v8=seed,v9=seed,v10=seed,v11=seed,v12=seed,v13=seed,v14=seed,v15=seed,v16=seed,v17=seed,v18=seed,v19
…
5=seed,v1956=seed,v1957=seed,v1958=seed,v1959=seed,v1960=seed,v1961=seed,v1962=seed,v1963=seed,v1964=seed,v1965=seed,v1966=seed,v1967=seed,v1968=seed,v1969=seed,v1970=seed,v1971=seed;return v0+v1971};
```

## prints {"mode":"minify","compress":false,"mangle":true,"check":{"fixture":"check"}}: code

```
length 9852, sha256 89cb1f76509cc605
globalThis.total=function(e){var s=e,v=e,d=e,t=e,n=e,r=e,a=e,o=e,l=e,i=e,u=e,c=e,f=e,h=e,g=e,p=e,b=e,m=e,y=e,x=e,T=e,w=e,k=e,S=e,E=e,C=e,A=e,O=e,P=e,I=e,M=e,D=e,R=e,N=e,L=e,F=e,j=e,_=e,$=e,B=e,H=e,G=e
…
=e,EY=e,CY=e,AY=e,OY=e,PY=e,IY=e,eQ=e,sQ=e,vQ=e,dQ=e,tQ=e,nQ=e,rQ=e,aQ=e,oQ=e,lQ=e,iQ=e,uQ=e,cQ=e,fQ=e,hQ=e,gQ=e,pQ=e,bQ=e,mQ=e,yQ=e,xQ=e,TQ=e,wQ=e,kQ=e,SQ=e,EQ=e,CQ=e,AQ=e,OQ=e,PQ=e,IQ=e;return s+e};
```

## prints {"mode":"minify","compress":false,"mangle":true,"check":{"fixture":"check"}}: check

```
{"pairs":1919,"letters":31}
```

## prints {"mode":"copy"}: code

```
length 26561, sha256 ee349e6c10c67980
globalThis.total = function (seed) {
var v0 = seed,
v1 = seed,
v2 = seed,
v3 = seed,
v4 = seed,
v5 = seed,
v6 = seed,
v7 = seed,
v8 = seed,
v9 = seed,
v10 = seed,
v11 = seed,
v12 = seed,
v13 = seed,
v
…
9 = seed,
v1960 = seed,
v1961 = seed,
v1962 = seed,
v1963 = seed,
v1964 = seed,
v1965 = seed,
v1966 = seed,
v1967 = seed,
v1968 = seed,
v1969 = seed,
v1970 = seed,
v1971 = seed;
return v0 + v1971;
};

```
