## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] var[19,22] name[23,24] ;[24,25] name[26,29] name[30,31] ;[31,32] const[33,38] name[39,40] =[41,42] num[43,44] ;[44,45] function[46,54] name[55,56] ([56,57] )[57,58] {[58,59] }[59,60] class[61,66] name[67,68] {[69,70] }[70,71] }[72,73] }[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: ClassDeclaration[0,75]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,75]
      body: StaticBlock[10,73]
        body[0]: VariableDeclaration[19,25] kind="var"
          declarations: VariableDeclarator[23,24]
            id: Identifier[23,24] name="a"
        body[1]: VariableDeclaration[26,32] kind="let"
          declarations: VariableDeclarator[30,31]
            id: Identifier[30,31] name="b"
        body[2]: VariableDeclaration[33,45] kind="const"
          declarations: VariableDeclarator[39,44]
            id: Identifier[39,40] name="c"
            init: Literal[43,44] value=1 raw="1"
        body[3]: FunctionDeclaration[46,60]
          id: Identifier[55,56] name="d"
          body: BlockStatement[58,60]
        body[4]: ClassDeclaration[61,71]
          id: Identifier[67,68] name="e"
          body: ClassBody[69,71]
```

## prints {"mode":"beautify"}: code

```
class C {
  static {
    var a;
    let b;
    const c = 1;
    function d() {}
    class e {}
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static{var a;let b;const c=1;function d(){}class e{}}}
```

## prints {"mode":"copy"}: code

```
class C { static { var a; let b; const c = 1; function d(){} class e {} } }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
      #3 class-static-block StaticBlock@10
        a [23,24]
        b [30,31]
        c [39,40] <- 39#3
        d [55,56]
        e [67,68]
        #4 function FunctionDeclaration@46
          arguments
        #5 class ClassDeclaration@61
          e [67,68]
```
