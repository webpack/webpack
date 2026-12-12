## tokenizes: tokens

```
function[0,8] *[8,9] name[10,13] ([13,14] )[14,15] {[16,17] name[18,25] .[25,26] name[26,29] ([29,30] name[30,35] )[35,36] ;[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39] generator
    id: Identifier[10,13] name="foo"
    body: BlockStatement[16,39]
      body: ExpressionStatement[18,37]
        expression: CallExpression[18,36]
          callee: MemberExpression[18,29]
            object: Identifier[18,25] name="console"
            property: Identifier[26,29] name="log"
          arguments: YieldExpression[30,35]
```

## prints {"mode":"beautify"}: code

```
function* foo() {
  console.log(yield);
}
```

## prints {"mode":"minify"}: code

```
function*foo(){console.log(yield)}
```

## prints {"mode":"copy"}: code

```
function* foo() { console.log(yield); }
```
