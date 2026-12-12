## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] class[16,21] {[22,23] }[23,24] .[24,25] name[25,36] ([36,37] )[37,38] )[38,39] ;[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExportDefaultDeclaration[0,40]
    declaration: CallExpression[16,38]
      callee: MemberExpression[16,36]
        object: ClassExpression[16,24]
          body: ClassBody[22,24]
        property: Identifier[25,36] name="getInstance"
```

## prints {"mode":"beautify"}: code

```
export default (class {}).getInstance();
```

## prints {"mode":"minify"}: code

```
export default(class{}).getInstance();
```

## prints {"mode":"copy"}: code

```
export default (class {}.getInstance());

```
