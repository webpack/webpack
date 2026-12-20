## tokenizes: tokens

```
{[0,1] function[2,10] name[11,15] ([15,16] )[16,17] {[18,19] }[19,20] name[21,25] ([25,26] )[26,27] ;[27,28] }[29,30] name[31,35] ([35,36] )[36,37] ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: BlockStatement[0,30]
    body[0]: FunctionDeclaration[2,20]
      id: Identifier[11,15] name="test"
      body: BlockStatement[18,20]
    body[1]: ExpressionStatement[21,28]
      expression: CallExpression[21,27]
        callee: Identifier[21,25] name="test"
  body[1]: ExpressionStatement[31,38]
    expression: CallExpression[31,37]
      callee: Identifier[31,35] name="test"
```

## prints {"mode":"beautify"}: code

```
{
  function test() {}
  test();
}
test();
```

## prints {"mode":"minify"}: code

```
{function test(){}test()}test();
```

## prints {"mode":"copy"}: code

```
{ function test() {} test(); } test();
```
