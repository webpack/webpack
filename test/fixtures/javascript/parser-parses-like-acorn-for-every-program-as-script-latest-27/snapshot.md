## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,15] ;[15,16] name[17,23] name[24,30] =[31,32] num[33,34] ;[34,35] [[36,37] string[37,47|38,46]="computed" ][47,48] =[49,50] num[51,52] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ClassDeclaration[0,54]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,54]
      body[0]: PropertyDefinition[10,16]
        key: Identifier[10,15] name="field"
      body[1]: PropertyDefinition[17,35] static
        key: Identifier[24,30] name="field2"
        value: Literal[33,34] value=2 raw="2"
      body[2]: PropertyDefinition[36,52] computed
        key: Literal[37,47] value="computed" raw="'computed'"
        value: Literal[51,52] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
class A {
  field;
  static field2=2;
  ["computed"]=3;
}
```

## prints {"mode":"minify"}: code

```
class A{field;static field2=2;["computed"]=3}
```

## prints {"mode":"copy"}: code

```
class A { field; static field2 = 2; ['computed'] = 3 }
```
