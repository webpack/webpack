## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] }[14,15] regexp[16,21|17,20]=/ 1 / end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: FunctionDeclaration[0,15]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,15]
  body[1]: ExpressionStatement[16,21]
    expression: Literal[16,21] raw="/ 1 /"
```

## prints {"mode":"beautify"}: code

```
function f() {}
/ 1 /;
```

## prints {"mode":"minify"}: code

```
function f(){}/ 1 /;
```

## prints {"mode":"copy"}: code

```
function f() {} / 1 /
```
