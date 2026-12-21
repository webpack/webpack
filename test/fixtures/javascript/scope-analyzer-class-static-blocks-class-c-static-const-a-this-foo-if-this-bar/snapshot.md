## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] const[19,24] {[25,26] name[27,28] }[29,30] =[31,32] this[33,37] .[37,38] name[38,41] ;[41,42] if[43,45] ([46,47] this[47,51] .[51,52] name[52,55] )[55,56] {[57,58] const[59,64] name[65,66] =[67,68] name[69,70] +/-[71,72] num[73,74] ;[74,75] this[76,80] .[80,81] name[81,84] ([84,85] name[85,86] )[86,87] ;[87,88] }[89,90] }[91,92] }[93,94] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: ClassDeclaration[0,94]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,94]
      body: StaticBlock[10,92]
        body[0]: VariableDeclaration[19,42] kind="const"
          declarations: VariableDeclarator[25,41]
            id: ObjectPattern[25,30]
              properties: Property[27,28] shorthand kind="init"
                key: Identifier[27,28] name="a"
                value: Identifier[27,28] name="a"
            init: MemberExpression[33,41]
              object: ThisExpression[33,37]
              property: Identifier[38,41] name="foo"
        body[1]: IfStatement[43,90]
          test: MemberExpression[47,55]
            object: ThisExpression[47,51]
            property: Identifier[52,55] name="bar"
          consequent: BlockStatement[57,90]
            body[0]: VariableDeclaration[59,75] kind="const"
              declarations: VariableDeclarator[65,74]
                id: Identifier[65,66] name="b"
                init: BinaryExpression[69,74] operator="+"
                  left: Identifier[69,70] name="a"
                  right: Literal[73,74] value=1 raw="1"
            body[1]: ExpressionStatement[76,88]
              expression: CallExpression[76,87]
                callee: MemberExpression[76,84]
                  object: ThisExpression[76,80]
                  property: Identifier[81,84] name="baz"
                arguments: Identifier[85,86] name="b"
```

## prints {"mode":"beautify"}: code

```
class C {
  static {
    const { a } = this.foo;
    if (this.bar) {
      const b = a + 1;
      this.baz(b);
    }
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static{const{a}=this.foo;if(this.bar){const b=a+1;this.baz(b)}}}
```

## prints {"mode":"copy"}: code

```
class C { static { const { a } = this.foo; if (this.bar) { const b = a + 1; this.baz(b); } } }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
      #3 class-static-block StaticBlock@10
        a [27,28] <- 27#3 69#4
        #4 block BlockStatement@57
          b [65,66] <- 65#4 85#4
shorthands: 27
```
