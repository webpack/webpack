## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] class[18,23] name[24,25] {[26,27] [[32,33] name[33,42] ][42,43] =[44,45] num[46,47] ;[47,48] }[51,52] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,11] name="fn"
    body: BlockStatement[14,54]
      body: ClassDeclaration[18,52]
        id: Identifier[24,25] name="A"
        body: ClassBody[26,52]
          body: PropertyDefinition[32,48] computed
            key: Identifier[33,42] name="arguments"
            value: Literal[46,47] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function fn() {
  class A {
    [arguments]=2;
  }
}
```

## prints {"mode":"minify"}: code

```
function fn(){class A{[arguments]=2}}
```

## prints {"mode":"copy"}: code

```
function fn() {
  class A {
    [arguments] = 2;
  }
}
```
