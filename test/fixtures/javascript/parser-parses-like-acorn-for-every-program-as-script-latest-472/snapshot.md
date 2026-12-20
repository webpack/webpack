## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,20] [[21,22] name[22,23] ][23,24] =[25,26] name[27,28] ;[28,29] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,31]
      body: ExpressionStatement[15,29]
        expression: AssignmentExpression[15,28] operator="="
          left: MemberExpression[15,24] computed
            object: Identifier[15,20] name="using"
            property: Identifier[22,23] name="x"
          right: Identifier[27,28] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  using[x] = a;
}
```

## prints {"mode":"minify"}: code

```
function f(){using[x]=a}
```

## prints {"mode":"copy"}: code

```
function f() { using [x] = a; }
```
