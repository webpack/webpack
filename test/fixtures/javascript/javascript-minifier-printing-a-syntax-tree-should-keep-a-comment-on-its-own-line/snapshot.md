## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] comment[5,13|7,11|5,7]/* name[14,15] ([15,16] )[16,17] ;[17,18] comment[19,27|21,25|19,21]/* name[28,29] ([29,30] )[30,31] ;[31,32] {[33,34] ;[35,36] }[37,38] function[39,47] name[48,49] ([49,50] )[50,51] {[52,53] comment[54,62|56,60|54,56]/* return[63,69] num[70,71] }[72,73] name[74,75] ([75,76] )[76,77] ;[77,78] name[79,80] ([80,81] )[81,82] ;[82,83] comment[84,92|86,90|84,86]/* comment[93,101|95,99|93,95]/* name[102,103] ([103,104] )[104,105] ;[105,106] comment[107,115|109,113|107,109]/* end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="f"
  body[1]: ExpressionStatement[14,18]
    expression: CallExpression[14,17]
      callee: Identifier[14,15] name="g"
  body[2]: ExpressionStatement[28,32]
    expression: CallExpression[28,31]
      callee: Identifier[28,29] name="h"
  body[3]: BlockStatement[33,38]
    body: EmptyStatement[35,36]
  body[4]: FunctionDeclaration[39,73]
    id: Identifier[48,49] name="k"
    body: BlockStatement[52,73]
      body: ReturnStatement[63,71]
        argument: Literal[70,71] value=1 raw="1"
  body[5]: ExpressionStatement[74,78]
    expression: CallExpression[74,77]
      callee: Identifier[74,75] name="k"
  body[6]: ExpressionStatement[79,83]
    expression: CallExpression[79,82]
      callee: Identifier[79,80] name="f"
  body[7]: ExpressionStatement[102,106]
    expression: CallExpression[102,105]
      callee: Identifier[102,103] name="g"
```

## prints {"mode":"beautify"}: code

```
f();
g();
h();
{}
function k() {
  return 1;
}
k();
f();
g();
```

## prints {"mode":"minify"}: code

```
f();g();h();{}function k(){return 1}k();f();g();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f();
/*! a */
g();
/*! b */h();function k(){/*! c */return 1}k();f();/*! e */ /*! f */g();
/*! d */
```

## prints {"mode":"beautify","compress":false,"mangle":false}: code

```
f();
/*! a */
g();
/*! b */
h();
{}
function k() {
  /*! c */return 1;
}
k();
f();/*! e */ /*! f */
g();
/*! d */
```

## prints {"mode":"copy"}: code

```
f();
/*! a */
g();
/*! b */ h();
{ ; }
function k() { /*! c */ return 1 }
k();
f(); /*! e */ /*! f */
g();
/*! d */   
```
