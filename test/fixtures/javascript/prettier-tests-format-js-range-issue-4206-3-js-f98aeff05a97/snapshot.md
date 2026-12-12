## tokenizes: tokens

```
comment[0,5|2,3|0,2]/* function[6,14] name[15,18] ([18,19] )[19,20] {[20,21] comment[22,26|24,24|22,24]/* }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[6,28]
    id: Identifier[15,18] name="Foo"
    body: BlockStatement[20,28]
```

## prints {"mode":"beautify"}: code

```
function Foo() {}
```

## prints {"mode":"minify"}: code

```
function Foo(){}
```

## prints {"mode":"copy"}: code

```
/* */ function Foo(){
/**/
}

```
