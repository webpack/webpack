## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ([11,12] name[12,13] =[14,15] name[16,17] )[17,18] {[19,20] name[21,24] name[25,26] ;[26,27] }[28,29] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,31]
      body: MethodDefinition[10,29] kind="method"
        key: Identifier[10,11] name="m"
        value: FunctionExpression[11,29]
          params: AssignmentPattern[12,17]
            left: Identifier[12,13] name="a"
            right: Identifier[16,17] name="x"
          body: BlockStatement[19,29]
            body: VariableDeclaration[21,27] kind="let"
              declarations: VariableDeclarator[25,26]
                id: Identifier[25,26] name="x"
```

## prints {"mode":"beautify"}: code

```
class C {
  m(a = x) {
    let x;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{m(a=x){let x}}
```

## prints {"mode":"copy"}: code

```
class C { m(a = x) { let x; } }
```
