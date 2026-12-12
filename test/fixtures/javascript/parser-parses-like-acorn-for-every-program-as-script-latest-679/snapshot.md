## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] {[22,23] name[24,25] }[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,29]
      body[0]: ReturnStatement[15,21]
      body[1]: BlockStatement[22,27]
        body: ExpressionStatement[24,25]
          expression: Identifier[24,25] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return;
  {
    a;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){return;{a}}
```

## prints {"mode":"copy"}: code

```
function f() { return
{ a } }
```
