## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: FunctionDeclaration[0,15]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,15]
      body: ExpressionStatement[13,14]
        expression: Identifier[13,14] name="x"
```

## prints {"mode":"beautify"}: code

```
function f() {
  x;
}
```

## prints {"mode":"minify"}: code

```
function f(){x}
```

## prints {"mode":"copy"}: code

```
function f(){x}
```
