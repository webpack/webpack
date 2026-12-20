## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[17,24] .[24,25] name[25,28] ([28,29] string[29,51|30,50]="testing line endings" )[51,52] ;[52,53] }[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,55]
      body: ExpressionStatement[17,53]
        expression: CallExpression[17,52]
          callee: MemberExpression[17,28]
            object: Identifier[17,24] name="console"
            property: Identifier[25,28] name="log"
          arguments: Literal[29,51] value="testing line endings" raw="\"testing line endings\""
```

## prints {"mode":"beautify"}: code

```
function f() {
  console.log("testing line endings");
}
```

## prints {"mode":"minify"}: code

```
function f(){console.log("testing line endings")}
```

## prints {"mode":"copy"}: code

```
function f() {
  console.log("testing line endings");
}

```
