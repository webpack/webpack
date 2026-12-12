## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* name[7,12] comment[12,19|14,17|12,14]/* function[19,27] name[28,29] ([30,31] )[31,32] {[33,34] }[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[7,35] async
    id: Identifier[28,29] name="f"
    body: BlockStatement[33,35]
```

## prints {"mode":"beautify"}: code

```
async function f() {}
```

## prints {"mode":"minify"}: code

```
async function f(){}
```

## prints {"mode":"copy"}: code

```
/* 1 */async/* 2 */function f () {}

```
