## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[17,23] comment[27,32|29,32|27,29]// ;[35,36] [[36,37] ][37,38] return[42,48] comment[52,57|54,57|52,54]// ;[60,61] name[61,64] comment[68,86|70,86|68,70]// return[89,95] ;[99,100] [[100,101] ][101,102] return[106,112] comment[113,126|115,124|113,115]/* ;[127,128] }[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body: FunctionDeclaration[0,130]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,130]
      body[0]: ReturnStatement[17,36]
      body[1]: ExpressionStatement[36,38]
        expression: ArrayExpression[36,38]
      body[2]: ReturnStatement[42,61]
      body[3]: ExpressionStatement[61,64]
        expression: Identifier[61,64] name="foo"
      body[4]: ReturnStatement[89,100]
      body[5]: ExpressionStatement[100,102]
        expression: ArrayExpression[100,102]
      body[6]: ReturnStatement[106,128]
```

## prints {"mode":"beautify"}: code

```
function a() {
  return;
  [];

  return;
  foo;
  return;
  [];

  return;
}
```

## prints {"mode":"minify"}: code

```
function a(){return;[];return;foo;return;[];return}
```

## prints {"mode":"copy"}: code

```
function a() {
  return

  // 11
  ;[]

  return

  // 21
  ;foo

  // prettier-ignore
  return

  ;[]

  return /* comment */ ;
}

```
