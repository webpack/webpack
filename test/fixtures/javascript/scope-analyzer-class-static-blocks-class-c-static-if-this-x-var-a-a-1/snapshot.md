## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] if[19,21] ([22,23] this[23,27] .[27,28] name[28,29] )[29,30] {[31,32] var[33,36] name[37,38] ;[38,39] name[40,41] =[42,43] num[44,45] ;[45,46] }[47,48] }[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ClassDeclaration[0,52]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,52]
      body: StaticBlock[10,50]
        body: IfStatement[19,48]
          test: MemberExpression[23,29]
            object: ThisExpression[23,27]
            property: Identifier[28,29] name="x"
          consequent: BlockStatement[31,48]
            body[0]: VariableDeclaration[33,39] kind="var"
              declarations: VariableDeclarator[37,38]
                id: Identifier[37,38] name="a"
            body[1]: ExpressionStatement[40,46]
              expression: AssignmentExpression[40,45] operator="="
                left: Identifier[40,41] name="a"
                right: Literal[44,45] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class C {
  static {
    if (this.x) {
      var a;
      a = 1;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static{if(this.x){var a;a=1}}}
```

## prints {"mode":"copy"}: code

```
class C { static { if (this.x) { var a; a = 1; } } }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
      #3 class-static-block StaticBlock@10
        a [37,38] <- 40#3
```
