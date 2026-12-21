## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] comment[9,14|11,12|9,11]/* comment[14,28|17,28|14,17]--> var[37,40] name[41,47] ;[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="script"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
  body[1]: VariableDeclaration[37,48] kind="var"
    declarations: VariableDeclarator[41,47]
      id: Identifier[41,47] name="foobar"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:4)
```

## prints {"compress":{"defaults":false},"mangle":false,"mode":"minify"}: code

```
var foo;var foobar;
```
