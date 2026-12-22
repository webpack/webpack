## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] }[13,14] ([14,15] ([15,16] )[16,17] =>[17,19] num[19,20] )[20,21] ;[21,22] class[22,27] name[28,29] {[29,30] name[30,36] name[37,38] ([38,39] )[39,40] {[40,41] }[41,42] }[42,43] for[43,46] ([46,47] name[47,48] name[49,51] name[52,53] )[53,54] ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: FunctionDeclaration[0,14]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,14]
  body[1]: ExpressionStatement[14,22]
    expression: ArrowFunctionExpression[15,20] expression
      body: Literal[19,20] value=1 raw="1"
  body[2]: ClassDeclaration[22,43]
    id: Identifier[28,29] name="A"
    body: ClassBody[29,43]
      body: MethodDefinition[30,42] static kind="method"
        key: Identifier[37,38] name="m"
        value: FunctionExpression[38,42]
          body: BlockStatement[40,42]
  body[3]: ForOfStatement[43,55]
    left: Identifier[47,48] name="a"
    right: Identifier[52,53] name="b"
    body: EmptyStatement[54,55]
```

## prints {"mode":"beautify"}: code

```
function f() {}
() => 1;
class A {
  static m() {}
}
for (a of b) ;
```

## prints {"mode":"minify"}: code

```
function f(){}()=>1;class A{static m(){}}for(a of b);
```

## prints {"mode":"copy"}: code

```
function f(){}(()=>1);class A{static m(){}}for(a of b);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration","ArrowFunctionExpression","MethodDefinition","ForOfStatement"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"generator"},true]},{"type":"ArrowFunctionExpression","do":"setFlag","args":[{"Flag":"async"},true]},{"type":"MethodDefinition","do":"setFlag","args":[{"Flag":"static"},false]},{"type":"ForOfStatement","do":"setFlag","args":[{"Flag":"await"},true]}]}}: code

```
function*f(){}async()=>1;class A{m(){}}for await(a of b);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration","ArrowFunctionExpression","MethodDefinition","ForOfStatement"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"generator"},true]},{"type":"ArrowFunctionExpression","do":"setFlag","args":[{"Flag":"async"},true]},{"type":"MethodDefinition","do":"setFlag","args":[{"Flag":"static"},false]},{"type":"ForOfStatement","do":"setFlag","args":[{"Flag":"await"},true]}]}}: visits

```
FunctionDeclaration[0,14] !setFlag
ArrowFunctionExpression[15,20] !setFlag
MethodDefinition[30,42] !setFlag
ForOfStatement[43,55] !setFlag
```
