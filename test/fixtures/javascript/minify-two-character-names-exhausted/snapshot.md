## tokenizes: tokens

```
length 230950, sha256 b7d1e3aeaa6cea90
name[0,10] .[10,11] name[11,16] =[17,18] function[19,27] ([28,29] name[29,33] )[33,34] {[35,36] var[37,40] name[41,43] =[44,45] name[46,50] ,[50,51] name[52,54] =[55,56] name[57,61] ,[61,62] name[63,6
…
49316] name[49317,49322] =[49323,49324] name[49325,49329] ;[49329,49330] return[49331,49337] name[49338,49340] +/-[49341,49342] name[49343,49348] ;[49348,49349] }[49350,49351] ;[49351,49352] end=49353
```

## parses: tree

```
length 623295, sha256 585b29b8c0d3c368
Program[0,49353] sourceType="module"
  body: ExpressionStatement[0,49352]
    expression: AssignmentExpression[0,49351] operator="="
      left: MemberExpression[0,16]
        object: Identifier[0,10]
…
nStatement[49331,49349]
            argument: BinaryExpression[49338,49348] operator="+"
              left: Identifier[49338,49340] name="v0"
              right: Identifier[49343,49348] name="v3599"
```

## prints {"mode":"beautify"}: code

```
length 56554, sha256 c5b13381d9e287c5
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

  v3589 = seed,
  v3590 = seed,
  v3591 = seed,
  v3592 = seed,
  v3593 = seed,
  v3594 = seed,
  v3595 = seed,
  v3596 = seed,
  v3597 = seed,
  v3598 = seed,
  v3599 = seed;
  return v0 + v3599;
};
```

## prints {"mode":"minify"}: code

```
length 38543, sha256 569aab57d46b4a93
globalThis.total=function(seed){var v0=seed,v1=seed,v2=seed,v3=seed,v4=seed,v5=seed,v6=seed,v7=seed,v8=seed,v9=seed,v10=seed,v11=seed,v12=seed,v13=seed,v14=seed,v15=seed,v16=seed,v17=seed,v18=seed,v19
…
3=seed,v3584=seed,v3585=seed,v3586=seed,v3587=seed,v3588=seed,v3589=seed,v3590=seed,v3591=seed,v3592=seed,v3593=seed,v3594=seed,v3595=seed,v3596=seed,v3597=seed,v3598=seed,v3599=seed;return v0+v3599};
```

## prints {"mode":"minify","compress":false,"mangle":true,"check":{"fixture":"check"}}: code

```
length 18086, sha256 02f2f263a3b09a38
globalThis.total=function(e){var s=e,v=e,d=e,t=e,n=e,r=e,a=e,o=e,l=e,i=e,u=e,c=e,f=e,h=e,g=e,p=e,b=e,m=e,y=e,x=e,T=e,w=e,k=e,S=e,E=e,C=e,A=e,O=e,P=e,I=e,M=e,D=e,R=e,N=e,L=e,F=e,j=e,_=e,$=e,B=e,H=e,G=e
…
e,lse=e,ise=e,use=e,cse=e,fse=e,hse=e,gse=e,pse=e,bse=e,mse=e,yse=e,xse=e,Tse=e,wse=e,kse=e,Sse=e,Ese=e,Cse=e,Ase=e,Ose=e,Pse=e,Ise=e,Mse=e,Dse=e,Rse=e,Nse=e,Lse=e,Fse=e,jse=e,_se=e,$se=e;return s+e};
```

## prints {"mode":"minify","compress":false,"mangle":true,"check":{"fixture":"check"}}: check

```
{"names":3600,"longest":3}
```

## prints {"mode":"copy"}: code

```
length 49353, sha256 7d2c68574b6ce3db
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
7 = seed,
v3588 = seed,
v3589 = seed,
v3590 = seed,
v3591 = seed,
v3592 = seed,
v3593 = seed,
v3594 = seed,
v3595 = seed,
v3596 = seed,
v3597 = seed,
v3598 = seed,
v3599 = seed;
return v0 + v3599;
};

```
