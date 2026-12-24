## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] name[19,22] ;[22,23] }[24,25] name[26,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: FunctionDeclaration[0,25]
    id: Identifier[9,14] name="first"
    body: BlockStatement[17,25]
      body: ExpressionStatement[19,23]
        expression: Identifier[19,22] name="one"
  body[1]: ExpressionStatement[26,30]
    expression: Identifier[26,29] name="two"
```

## prints {"mode":"beautify"}: code

```
function first() {
  one;
}
two;
```

## prints {"mode":"minify"}: code

```
function first(){one}two;
```

## prints {"mode":"copy"}: code

```
function first() { one; }
two;

```
