## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] privateId[7,9|8,9]="x" ;[9,10] name[10,16] {[16,17] privateId[17,19|18,19]="x" in[20,22] num[23,24] }[24,25] }[25,26] )[26,27] ;[27,28] ([28,29] class[29,34] {[34,35] privateId[35,37|36,37]="y" ;[37,38] name[38,44] {[44,45] privateId[45,47|46,47]="y" in[48,50] {[51,52] }[52,53] }[53,54] }[54,55] )[55,56] ;[56,57] ([57,58] class[58,63] {[63,64] privateId[64,66|65,66]="z" ;[66,67] name[67,73] {[73,74] privateId[74,76|75,76]="z" in[77,79] name[80,81] }[81,82] }[82,83] )[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: ExpressionStatement[0,28]
    expression: ClassExpression[1,26]
      body: ClassBody[6,26]
        body[0]: PropertyDefinition[7,10]
          key: PrivateIdentifier[7,9] name="x"
        body[1]: StaticBlock[10,25]
          body: ExpressionStatement[17,24]
            expression: BinaryExpression[17,24] operator="in"
              left: PrivateIdentifier[17,19] name="x"
              right: Literal[23,24] value=1 raw="1"
  body[1]: ExpressionStatement[28,57]
    expression: ClassExpression[29,55]
      body: ClassBody[34,55]
        body[0]: PropertyDefinition[35,38]
          key: PrivateIdentifier[35,37] name="y"
        body[1]: StaticBlock[38,54]
          body: ExpressionStatement[45,53]
            expression: BinaryExpression[45,53] operator="in"
              left: PrivateIdentifier[45,47] name="y"
              right: ObjectExpression[51,53]
  body[2]: ExpressionStatement[57,84]
    expression: ClassExpression[58,83]
      body: ClassBody[63,83]
        body[0]: PropertyDefinition[64,67]
          key: PrivateIdentifier[64,66] name="z"
        body[1]: StaticBlock[67,82]
          body: ExpressionStatement[74,81]
            expression: BinaryExpression[74,81] operator="in"
              left: PrivateIdentifier[74,76] name="z"
              right: Identifier[80,81] name="o"
```

## prints {"mode":"beautify"}: code

```
(
  class {
    #x;
    static {
      #x in 1;
    }
  }
);
(
  class {
    #y;
    static {
      #y in {};
    }
  }
);
(
  class {
    #z;
    static {
      #z in o;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{#x;static{#x in 1}});(class{#y;static{#y in{}}});(class{#z;static{#z in o}});
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
(class{#s;static{#s in 1}});(class{#c;static{#c in o}});
```

## prints {"mode":"copy"}: code

```
(class{#x;static{#x in 1}});(class{#y;static{#y in {}}});(class{#z;static{#z in o}})
```
