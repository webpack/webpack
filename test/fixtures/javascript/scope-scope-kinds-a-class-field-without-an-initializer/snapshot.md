## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ;[11,12] [[13,14] name[14,15] ][15,16] ;[16,17] name[18,24] name[25,26] ;[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ClassDeclaration[0,29]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,29]
      body[0]: PropertyDefinition[10,12]
        key: Identifier[10,11] name="f"
      body[1]: PropertyDefinition[13,17] computed
        key: Identifier[14,15] name="g"
      body[2]: PropertyDefinition[18,27] static
        key: Identifier[25,26] name="s"
```

## prints {"mode":"beautify"}: code

```
class C {
  f;
  [g];
  static s;
}
```

## prints {"mode":"minify"}: code

```
class C{f;[g];static s}
```

## prints {"mode":"copy"}: code

```
class C { f; [g]; static s; }
```
