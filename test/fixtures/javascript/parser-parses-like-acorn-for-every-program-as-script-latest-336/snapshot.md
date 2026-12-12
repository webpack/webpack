## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] =[12,13] new[14,17] .[17,18] name[18,24] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ClassDeclaration[0,26]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,26]
      body: PropertyDefinition[10,24]
        key: Identifier[10,11] name="m"
        value: MetaProperty[14,24]
          meta: Identifier[14,17] name="new"
          property: Identifier[18,24] name="target"
```

## prints {"mode":"beautify"}: code

```
class A {
  m=new.target;
}
```

## prints {"mode":"minify"}: code

```
class A{m=new.target}
```

## prints {"mode":"copy"}: code

```
class A { m = new.target }
```
