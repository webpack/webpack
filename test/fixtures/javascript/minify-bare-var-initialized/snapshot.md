## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] num[8,9] ;[9,10] var[10,13] name[14,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,7] name="foo"
      init: Literal[8,9] value=1 raw="1"
  body[1]: VariableDeclaration[10,21] kind="var"
    declarations: VariableDeclarator[14,20]
      id: Identifier[14,20] name="foobar"
```

## prints {"mode":"beautify"}: code

```
var foo = 1;
var foobar;
```

## prints {"mode":"minify"}: code

```
var foo=1;var foobar;
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
var foo=1;var foobar;
```

## prints {"mode":"copy"}: code

```
var foo=1;var foobar;

```
