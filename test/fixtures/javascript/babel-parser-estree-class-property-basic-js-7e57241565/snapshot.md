## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] =[16,17] string[18,23|19,22]="bar" ;[23,24] [[27,28] name[28,31] ][31,32] =[33,34] name[35,38] ;[38,39] name[42,48] string[49,54|50,53]="qux" =[55,56] string[57,63|58,62]="quux" ;[63,64] name[67,73] [[74,75] name[75,79] ][79,80] =[81,82] string[83,88|84,87]="qux" ;[88,89] }[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body: ClassDeclaration[0,91]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,91]
      body[0]: PropertyDefinition[12,24]
        key: Identifier[12,15] name="foo"
        value: Literal[18,23] value="bar" raw="\"bar\""
      body[1]: PropertyDefinition[27,39] computed
        key: Identifier[28,31] name="bar"
        value: Identifier[35,38] name="foo"
      body[2]: PropertyDefinition[42,64] static
        key: Literal[49,54] value="qux" raw="\"qux\""
        value: Literal[57,63] value="quux" raw="\"quux\""
      body[3]: PropertyDefinition[67,89] computed static
        key: Identifier[75,79] name="quux"
        value: Literal[83,88] value="qux" raw="\"qux\""
```

## prints {"mode":"beautify"}: code

```
class A {
  foo="bar";
  [bar]=foo;
  static qux="quux";
  static [quux]="qux";
}
```

## prints {"mode":"minify"}: code

```
class A{foo="bar";[bar]=foo;static qux="quux";static[quux]="qux"}
```

## prints {"mode":"copy"}: code

```
class A {
  foo = "bar";
  [bar] = foo;
  static "qux" = "quux";
  static [quux] = "qux";
}

```
