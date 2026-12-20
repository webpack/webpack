## tokenizes: tokens

```
{[0,1] name[2,7] name[8,12] =[13,14] name[15,16] ;[16,17] }[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: BlockStatement[0,19]
    body: VariableDeclaration[2,17] kind="using"
      declarations: VariableDeclarator[8,16]
        id: Identifier[8,12] name="𐐀𐐁"
        init: Identifier[15,16] name="a"
```

## prints {"mode":"beautify"}: code

```
{
  using 𐐀𐐁 = a;
}
```

## prints {"mode":"minify"}: code

```
{using 𐐀𐐁=a}
```

## prints {"mode":"copy"}: code

```
{ using 𐐀𐐁 = a; }
```
