## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] =[12,13] name[14,15] ;[15,16] name[17,23] name[24,25] =[26,27] name[28,29] ;[29,30] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ClassDeclaration[0,32]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,32]
      body[0]: PropertyDefinition[10,16]
        key: Identifier[10,11] name="f"
        value: Identifier[14,15] name="g"
      body[1]: PropertyDefinition[17,30] static
        key: Identifier[24,25] name="s"
        value: Identifier[28,29] name="h"
```

## prints {"mode":"beautify"}: code

```
class C {
  f=g;
  static s=h;
}
```

## prints {"mode":"minify"}: code

```
class C{f=g;static s=h}
```

## prints {"mode":"copy"}: code

```
class C { f = g; static s = h; }
```
