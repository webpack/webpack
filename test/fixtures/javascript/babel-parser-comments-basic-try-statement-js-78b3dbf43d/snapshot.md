## tokenizes: tokens

```
comment[0,5|2,3|0,2]/* try[6,9] comment[10,15|12,13|10,12]/* {[16,17] comment[22,27|24,25|22,24]/* throw[28,33] comment[34,39|36,37|34,36]/* string[40,44|41,43]="no" comment[45,50|47,48|45,47]/* ;[50,51] comment[52,57|54,55|52,54]/* }[57,58] comment[59,64|61,62|59,61]/* catch[65,70] comment[71,76|73,74|71,73]/* ([77,78] comment[79,84|81,82|79,81]/* name[85,86] comment[87,93|89,91|87,89]/* )[94,95] comment[96,102|98,100|96,98]/* {[103,104] comment[105,111|107,109|105,107]/* }[112,113] comment[114,120|116,118|114,116]/* finally[121,128] comment[129,135|131,133|129,131]/* {[136,137] comment[138,144|140,142|138,140]/* }[145,146] comment[147,153|149,151|147,149]/* end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body: TryStatement[6,146]
    block: BlockStatement[16,58]
      body: ThrowStatement[28,51]
        argument: Literal[40,44] value="no" raw="\"no\""
    handler: CatchClause[65,113]
      param: Identifier[85,86] name="e"
      body: BlockStatement[103,113]
    finalizer: BlockStatement[136,146]
```

## prints {"mode":"beautify"}: code

```
try {
  throw "no";
} catch (e) {} finally {}
```

## prints {"mode":"minify"}: code

```
try{throw"no"}catch(e){}finally{}
```

## prints {"mode":"copy"}: code

```
/*1*/ try /*2*/ {
    /*3*/ throw /*4*/ "no" /*5*/;
/*6*/} /*7*/ catch /*8*/ ( /*9*/ e /*10*/ ) /*11*/ { /*12*/
} /*13*/ finally /*14*/ { /*15*/ } /*16*/

```
