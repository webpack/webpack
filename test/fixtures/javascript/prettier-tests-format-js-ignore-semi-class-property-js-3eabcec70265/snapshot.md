## tokenizes: tokens

```
class[0,5] name[6,20] {[21,22] comment[25,43|27,43|25,27]// name[46,47] =[50,51] num[54,55] +/-[57,58] num[58,59] ;[62,63] [[66,67] name[67,68] ][68,69] =[70,71] num[72,73] ;[73,74] comment[77,95|79,95|77,79]// name[98,99] =[102,103] num[106,107] +/-[109,110] num[110,111] ;[114,115] *[118,119] name[119,120] ([120,121] )[121,122] {[123,124] }[124,125] comment[128,146|130,146|128,130]// privateId[149,151|150,151]="e" =[154,155] num[158,159] +/-[161,162] num[162,163] ;[166,167] [[170,171] name[171,172] ][172,173] =[174,175] num[176,177] ;[177,178] }[179,180] end=181
```

## parses: tree

```
Program[0,181] sourceType="module"
  body: ClassDeclaration[0,180]
    id: Identifier[6,20] name="NeedsSemicolon"
    body: ClassBody[21,180]
      body[0]: PropertyDefinition[46,63]
        key: Identifier[46,47] name="a"
        value: BinaryExpression[54,59] operator="+"
          left: Literal[54,55] value=1 raw="1"
          right: Literal[58,59] value=2 raw="2"
      body[1]: PropertyDefinition[66,74] computed
        key: Identifier[67,68] name="b"
        value: Literal[72,73] value=2 raw="2"
      body[2]: PropertyDefinition[98,115]
        key: Identifier[98,99] name="c"
        value: BinaryExpression[106,111] operator="+"
          left: Literal[106,107] value=1 raw="1"
          right: Literal[110,111] value=2 raw="2"
      body[3]: MethodDefinition[118,125] kind="method"
        key: Identifier[119,120] name="d"
        value: FunctionExpression[120,125] generator
          body: BlockStatement[123,125]
      body[4]: PropertyDefinition[149,167]
        key: PrivateIdentifier[149,151] name="e"
        value: BinaryExpression[158,163] operator="+"
          left: Literal[158,159] value=1 raw="1"
          right: Literal[162,163] value=2 raw="2"
      body[5]: PropertyDefinition[170,178] computed
        key: Identifier[171,172] name="f"
        value: Literal[176,177] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
class NeedsSemicolon {
  a=1 + 2;
  [b]=2;
  c=1 + 2;
  * d() {}
  #e=1 + 2;
  [f]=2;
}
```

## prints {"mode":"minify"}: code

```
class NeedsSemicolon{a=1+2;[b]=2;c=1+2;*d(){}#e=1+2;[f]=2}
```

## prints {"mode":"copy"}: code

```
class NeedsSemicolon {
  // prettier-ignore
  a   =   1  +2   ;
  [b] = 2;
  // prettier-ignore
  c   =   1  +2   ;
  *d() {}
  // prettier-ignore
  #e   =   1  +2   ;
  [f] = 2;
}

```
