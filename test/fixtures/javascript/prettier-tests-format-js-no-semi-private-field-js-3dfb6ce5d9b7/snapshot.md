## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,18|13,18]="field" =[19,20] string[21,28|22,27]="value" ;[28,29] [[32,33] string[33,41|34,40]="method" ][41,42] ([42,43] )[43,44] {[45,46] }[46,47] }[48,49] class[51,56] name[57,77] {[78,79] name[82,83] =[84,85] {[86,87] }[87,88] ;[88,89] privateId[92,95|93,95]="in" =[96,97] {[98,99] }[99,100] ;[100,101] name[104,105] =[106,107] {[108,109] }[109,110] ;[110,111] privateId[114,125|115,125]="instanceof" =[126,127] {[128,129] }[129,130] ;[130,131] }[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: ClassDeclaration[0,49]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,49]
      body[0]: PropertyDefinition[12,29]
        key: PrivateIdentifier[12,18] name="field"
        value: Literal[21,28] value="value" raw="'value'"
      body[1]: MethodDefinition[32,47] computed kind="method"
        key: Literal[33,41] value="method" raw="\"method\""
        value: FunctionExpression[42,47]
          body: BlockStatement[45,47]
  body[1]: ClassDeclaration[51,133]
    id: Identifier[57,77] name="PrivateKeywordFields"
    body: ClassBody[78,133]
      body[0]: PropertyDefinition[82,89]
        key: Identifier[82,83] name="a"
        value: ObjectExpression[86,88]
      body[1]: PropertyDefinition[92,101]
        key: PrivateIdentifier[92,95] name="in"
        value: ObjectExpression[98,100]
      body[2]: PropertyDefinition[104,111]
        key: Identifier[104,105] name="b"
        value: ObjectExpression[108,110]
      body[3]: PropertyDefinition[114,131]
        key: PrivateIdentifier[114,125] name="instanceof"
        value: ObjectExpression[128,130]
```

## prints {"mode":"beautify"}: code

```
class C {
  #field="value";
  ["method"]() {}
}

class PrivateKeywordFields {
  a={};
  #in={};
  b={};
  #instanceof={};
}
```

## prints {"mode":"minify"}: code

```
class C{#field="value";["method"](){}}class PrivateKeywordFields{a={};#in={};b={};#instanceof={}}
```

## prints {"mode":"copy"}: code

```
class C {
  #field = 'value';
  ["method"]() {}
}

class PrivateKeywordFields {
  a = {};
  #in = {};
  b = {};
  #instanceof = {};
}

```
