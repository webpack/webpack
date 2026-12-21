## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="f" =[13,14] name[15,16] ;[16,17] name[18,19] =[20,21] this[22,26] .[26,27] privateId[27,29|28,29]="f" }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,31]
      body[0]: PropertyDefinition[10,17]
        key: PrivateIdentifier[10,12] name="f"
        value: Identifier[15,16] name="g"
      body[1]: PropertyDefinition[18,29]
        key: Identifier[18,19] name="e"
        value: MemberExpression[22,29]
          object: ThisExpression[22,26]
          property: PrivateIdentifier[27,29] name="f"
```

## prints {"mode":"beautify"}: code

```
class C {
  #f=g;
  e=this.#f;
}
```

## prints {"mode":"minify"}: code

```
class C{#f=g;e=this.#f}
```

## prints {"mode":"copy"}: code

```
class C { #f = g; e = this.#f }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
      #3 class-field-initializer Identifier@15
      #4 class-field-initializer MemberExpression@22
free: g 15#3
```
