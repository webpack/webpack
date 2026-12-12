## tokenizes: tokens

```
export[7,13] var[14,17] name[18,23] =[24,25] string[26,33|27,32]="world" ;[33,34] name[41,48] .[48,49] name[49,52] ([52,53] import[53,59] .[59,60] name[60,64] .[64,65] name[65,68] )[68,69] ;[69,70] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: ExportNamedDeclaration[7,34]
    declaration: VariableDeclaration[14,34] kind="var"
      declarations: VariableDeclarator[18,33]
        id: Identifier[18,23] name="hello"
        init: Literal[26,33] value="world" raw="'world'"
  body[1]: ExpressionStatement[41,70]
    expression: CallExpression[41,69]
      callee: MemberExpression[41,52]
        object: Identifier[41,48] name="console"
        property: Identifier[49,52] name="log"
      arguments: MemberExpression[53,68]
        object: MetaProperty[53,64]
          meta: Identifier[53,59] name="import"
          property: Identifier[60,64] name="meta"
        property: Identifier[65,68] name="url"
```

## prints {"mode":"beautify"}: code

```
export var hello = "world";
console.log(import.meta.url);
```

## prints {"mode":"minify"}: code

```
export var hello="world";console.log(import.meta.url);
```

## prints {"mode":"copy"}: code

```

      export var hello = 'world';
      console.log(import.meta.url);
    
```
