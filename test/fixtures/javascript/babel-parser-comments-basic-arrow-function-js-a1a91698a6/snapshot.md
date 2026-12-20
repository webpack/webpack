## tokenizes: tokens

```
([0,1] comment[1,6|3,4|1,3]/* )[6,7] =>[7,9] name[9,10] ;[10,11] ([13,14] comment[14,19|16,17|14,16]/* name[19,20] comment[20,25|22,23|20,22]/* ,[25,26] comment[26,31|28,29|26,28]/* )[31,32] comment[33,38|35,36|33,35]/* =>[39,41] comment[42,47|44,45|42,44]/* {[48,49] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: ArrowFunctionExpression[0,10] expression
      body: Identifier[9,10] name="x"
  body[1]: ExpressionStatement[13,50]
    expression: ArrowFunctionExpression[13,50]
      params: Identifier[19,20] name="x"
      body: BlockStatement[48,50]
```

## prints {"mode":"beautify"}: code

```
() => x;

(x) => {};
```

## prints {"mode":"minify"}: code

```
()=>x;x=>{};
```

## prints {"mode":"copy"}: code

```
(/*1*/)=>x;

(/*1*/x/*2*/,/*3*/) /*4*/ => /*5*/ {}

```
