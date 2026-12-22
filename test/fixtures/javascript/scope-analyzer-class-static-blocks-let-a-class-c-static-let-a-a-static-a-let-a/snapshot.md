## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] class[7,12] name[13,14] {[15,16] name[17,23] {[24,25] name[26,29] name[30,31] ;[31,32] name[33,34] ;[34,35] }[36,37] name[38,44] {[45,46] name[47,48] ;[48,49] name[50,53] name[54,55] ;[55,56] }[57,58] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ClassDeclaration[7,60]
    id: Identifier[13,14] name="C"
    body: ClassBody[15,60]
      body[0]: StaticBlock[17,37]
        body[0]: VariableDeclaration[26,32] kind="let"
          declarations: VariableDeclarator[30,31]
            id: Identifier[30,31] name="a"
        body[1]: ExpressionStatement[33,35]
          expression: Identifier[33,34] name="a"
      body[1]: StaticBlock[38,58]
        body[0]: ExpressionStatement[47,49]
          expression: Identifier[47,48] name="a"
        body[1]: VariableDeclaration[50,56] kind="let"
          declarations: VariableDeclarator[54,55]
            id: Identifier[54,55] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
class C {
  static {
    let a;
    a;
  }
  static {
    a;
    let a;
  }
}
```

## prints {"mode":"minify"}: code

```
let a;class C{static{let a;a}static{a;let a}}
```

## prints {"mode":"copy"}: code

```
let a; class C { static { let a; a; } static { a; let a; } }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5]
    C [13,14]
    #2 class ClassDeclaration@7
      C [13,14]
      #3 class-static-block StaticBlock@17
        a [30,31] <- 33#3
      #4 class-static-block StaticBlock@38
        a [54,55] <- 47#4
```
