## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] name[19,20] =[21,22] num[23,24] ;[24,25] if[26,28] ([29,30] this[30,34] .[34,35] name[35,36] )[36,37] {[38,39] var[40,43] name[44,45] ;[45,46] }[47,48] }[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ClassDeclaration[0,52]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,52]
      body: StaticBlock[10,50]
        body[0]: ExpressionStatement[19,25]
          expression: AssignmentExpression[19,24] operator="="
            left: Identifier[19,20] name="a"
            right: Literal[23,24] value=1 raw="1"
        body[1]: IfStatement[26,48]
          test: MemberExpression[30,36]
            object: ThisExpression[30,34]
            property: Identifier[35,36] name="x"
          consequent: BlockStatement[38,48]
            body: VariableDeclaration[40,46] kind="var"
              declarations: VariableDeclarator[44,45]
                id: Identifier[44,45] name="a"
```

## prints {"mode":"beautify"}: code

```
class C {
  static {
    a = 1;
    if (this.x) {
      var a;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static{a=1;if(this.x){var a}}}
```

## prints {"mode":"copy"}: code

```
class C { static { a = 1; if (this.x) { var a; } } }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
      #3 class-static-block StaticBlock@10
        a [44,45] <- 19#3
```
