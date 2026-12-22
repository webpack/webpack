## tokenizes: tokens

```
var[0,3] name[4,7] ,[7,8] name[8,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,15] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
    declarations[1]: VariableDeclarator[8,14]
      id: Identifier[8,14] name="foobar"
```

## prints {"mode":"beautify"}: code

```
var foo, foobar;
```

## prints {"mode":"minify"}: code

```
var foo,foobar;
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
var foo,foobar;
```

## prints {"mode":"copy"}: code

```
var foo,foobar;

```
