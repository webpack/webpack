## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] class[7,12] name[13,14] {[15,16] name[17,23] {[24,25] name[26,29] :[29,30] {[31,32] this[33,37] .[37,38] name[38,39] =[40,41] name[42,43] }[44,45] }[46,47] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ClassDeclaration[7,49]
    id: Identifier[13,14] name="C"
    body: ClassBody[15,49]
      body: StaticBlock[17,47]
        body: LabeledStatement[26,45]
          label: Identifier[26,29] name="lbl"
          body: BlockStatement[31,45]
            body: ExpressionStatement[33,43]
              expression: AssignmentExpression[33,43] operator="="
                left: MemberExpression[33,39]
                  object: ThisExpression[33,37]
                  property: Identifier[38,39] name="b"
                right: Identifier[42,43] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
class C {
  static {
    lbl: {
      this.b = a;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
let a;class C{static{lbl:{this.b=a}}}
```

## prints {"mode":"copy"}: code

```
let a; class C { static { lbl: { this.b = a } } }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 42#3
    C [13,14]
    #2 class ClassDeclaration@7
      C [13,14]
      #3 class-static-block StaticBlock@17
```
