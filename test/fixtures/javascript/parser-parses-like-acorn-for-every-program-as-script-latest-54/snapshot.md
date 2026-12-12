## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] num[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,25]
      body[0]: ReturnStatement[15,21]
      body[1]: ExpressionStatement[22,23]
        expression: Literal[22,23] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return;
  1;
}
```

## prints {"mode":"minify"}: code

```
function f(){return;1}
```

## prints {"mode":"copy"}: code

```
function f() { return
1 }
```
