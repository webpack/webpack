## tokenizes: tokens

```
name[0,5] comment[6,13|8,11|6,8]/* function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] }[28,29] name[30,35] comment[36,40|38,40|36,38]// function[41,49] name[50,51] ([51,52] )[52,53] {[54,55] }[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: FunctionDeclaration[0,29] async
    id: Identifier[23,24] name="f"
    body: BlockStatement[27,29]
  body[1]: ExpressionStatement[30,35]
    expression: Identifier[30,35] name="async"
  body[2]: FunctionDeclaration[41,56]
    id: Identifier[50,51] name="g"
    body: BlockStatement[54,56]
```

## prints {"mode":"beautify"}: code

```
async function f() {}
async;
function g() {}
```

## prints {"mode":"minify"}: code

```
async function f(){}async;function g(){}
```

## prints {"mode":"copy"}: code

```
async /* a */ function f() {} async // a
function g() {}
```
