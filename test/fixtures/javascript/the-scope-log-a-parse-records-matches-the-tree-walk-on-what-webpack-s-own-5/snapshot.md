## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] =[12,13] num[14,15] ;[15,16] privateId[17,19|18,19]="p" =[20,21] this[22,26] .[26,27] name[27,28] ;[28,29] name[30,36] name[37,38] =[39,40] name[41,42] ;[42,43] name[44,50] {[51,52] name[53,54] ;[54,55] name[56,59] name[60,61] =[62,63] num[64,65] ;[65,66] }[67,68] }[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ClassDeclaration[0,70]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,70]
      body[0]: PropertyDefinition[10,16]
        key: Identifier[10,11] name="x"
        value: Literal[14,15] value=1 raw="1"
      body[1]: PropertyDefinition[17,29]
        key: PrivateIdentifier[17,19] name="p"
        value: MemberExpression[22,28]
          object: ThisExpression[22,26]
          property: Identifier[27,28] name="x"
      body[2]: PropertyDefinition[30,43] static
        key: Identifier[37,38] name="y"
        value: Identifier[41,42] name="A"
      body[3]: StaticBlock[44,68]
        body[0]: ExpressionStatement[53,55]
          expression: Identifier[53,54] name="z"
        body[1]: VariableDeclaration[56,66] kind="let"
          declarations: VariableDeclarator[60,65]
            id: Identifier[60,61] name="w"
            init: Literal[64,65] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class A {
  x=1;
  #p=this.x;
  static y=A;
  static {
    z;
    let w = 1;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{x=1;#p=this.x;static y=A;static{z;let w=1}}
```

## prints {"mode":"copy"}: code

```
class A { x = 1; #p = this.x; static y = A; static { z; let w = 1; } }
```
