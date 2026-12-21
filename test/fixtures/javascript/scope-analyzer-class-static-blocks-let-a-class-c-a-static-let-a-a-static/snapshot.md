## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] class[7,12] name[13,14] {[15,16] [[17,18] name[18,19] ][19,20] ;[20,21] name[22,28] {[29,30] name[31,34] name[35,36] ;[36,37] }[38,39] [[40,41] name[41,42] ][42,43] ;[43,44] name[45,51] {[52,53] function[54,62] name[63,64] ([64,65] )[65,66] {[66,67] }[67,68] }[69,70] [[71,72] name[72,73] ][73,74] ;[74,75] name[76,82] {[83,84] var[85,88] name[89,90] ;[90,91] }[92,93] [[94,95] name[95,96] ][96,97] ;[97,98] }[99,100] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ClassDeclaration[7,100]
    id: Identifier[13,14] name="C"
    body: ClassBody[15,100]
      body[0]: PropertyDefinition[17,21] computed
        key: Identifier[18,19] name="a"
      body[1]: StaticBlock[22,39]
        body: VariableDeclaration[31,37] kind="let"
          declarations: VariableDeclarator[35,36]
            id: Identifier[35,36] name="a"
      body[2]: PropertyDefinition[40,44] computed
        key: Identifier[41,42] name="a"
      body[3]: StaticBlock[45,70]
        body: FunctionDeclaration[54,68]
          id: Identifier[63,64] name="a"
          body: BlockStatement[66,68]
      body[4]: PropertyDefinition[71,75] computed
        key: Identifier[72,73] name="a"
      body[5]: StaticBlock[76,93]
        body: VariableDeclaration[85,91] kind="var"
          declarations: VariableDeclarator[89,90]
            id: Identifier[89,90] name="a"
      body[6]: PropertyDefinition[94,98] computed
        key: Identifier[95,96] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
class C {
  [a];
  static {
    let a;
  }
  [a];
  static {
    function a() {}
  }
  [a];
  static {
    var a;
  }
  [a];
}
```

## prints {"mode":"minify"}: code

```
let a;class C{[a];static{let a}[a];static{function a(){}}[a];static{var a}[a]}
```

## prints {"mode":"copy"}: code

```
let a; class C { [a]; static { let a; } [a]; static { function a(){} } [a]; static { var a; } [a]; }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 18#2 41#2 72#2 95#2
    C [13,14]
    #2 class ClassDeclaration@7
      C [13,14]
      #3 class-static-block StaticBlock@22
        a [35,36]
      #4 class-static-block StaticBlock@45
        a [63,64]
        #5 function FunctionDeclaration@54
          arguments
      #6 class-static-block StaticBlock@76
        a [89,90]
```
