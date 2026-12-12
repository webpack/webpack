## tokenizes: tokens

```
{[0,1] var[4,7] name[8,9] ;[9,10] {[13,14] name[15,18] name[19,20] ;[20,21] }[22,23] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: BlockStatement[0,25]
    body[0]: VariableDeclaration[4,10] kind="var"
      declarations: VariableDeclarator[8,9]
        id: Identifier[8,9] name="a"
    body[1]: BlockStatement[13,23]
      body: VariableDeclaration[15,21] kind="let"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="a"
```

## prints {"mode":"beautify"}: code

```
{
  var a;
  {
    let a;
  }
}
```

## prints {"mode":"minify"}: code

```
{var a;{let a}}
```

## prints {"mode":"copy"}: code

```
{
  var a;
  { let a; }
}

```
