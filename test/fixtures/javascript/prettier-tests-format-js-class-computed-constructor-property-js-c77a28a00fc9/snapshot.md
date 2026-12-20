## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] [[12,13] name[13,24] ][24,25] }[26,27] class[29,34] name[35,36] {[37,38] [[41,42] string[42,55|43,54]="constructor" ][55,56] }[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: ClassDeclaration[0,27]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,27]
      body: PropertyDefinition[12,25] computed
        key: Identifier[13,24] name="constructor"
  body[1]: ClassDeclaration[29,58]
    id: Identifier[35,36] name="B"
    body: ClassBody[37,58]
      body: PropertyDefinition[41,56] computed
        key: Literal[42,55] value="constructor" raw="\"constructor\""
```

## prints {"mode":"beautify"}: code

```
class A {
  [constructor];
}

class B {
  ["constructor"];
}
```

## prints {"mode":"minify"}: code

```
class A{[constructor]}class B{["constructor"]}
```

## prints {"mode":"copy"}: code

```
class A {
  [constructor]
}

class B {
  ["constructor"]
}

```
