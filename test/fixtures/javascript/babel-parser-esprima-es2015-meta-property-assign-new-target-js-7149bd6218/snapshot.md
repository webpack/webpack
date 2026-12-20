## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[19,22] name[23,24] =[25,26] new[27,30] .[30,31] name[31,37] ;[37,38] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,40]
      body: VariableDeclaration[19,38] kind="let"
        declarations: VariableDeclarator[23,37]
          id: Identifier[23,24] name="x"
          init: MetaProperty[27,37]
            meta: Identifier[27,30] name="new"
            property: Identifier[31,37] name="target"
```

## prints {"mode":"beautify"}: code

```
function f() {
  let x = new.target;
}
```

## prints {"mode":"minify"}: code

```
function f(){let x=new.target}
```

## prints {"mode":"copy"}: code

```
function f() {
    let x = new.target;
}

```
