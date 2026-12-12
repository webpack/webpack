## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] class[16,21] name[22,23] {[24,25] }[25,26] )[26,27] .[27,28] name[28,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExportDefaultDeclaration[0,32]
    declaration: MemberExpression[15,32]
      object: ClassExpression[16,26]
        id: Identifier[22,23] name="C"
        body: ClassBody[24,26]
      property: Identifier[28,32] name="name"
```

## prints {"mode":"beautify"}: code

```
export default (class C {}).name;
```

## prints {"mode":"minify"}: code

```
export default(class C{}).name;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export default(class{}).name;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export default(class{}).name;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export default(class{}).name;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default(class{}).name

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export default(class{}).name;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export default(class{}).name;
```

## prints {"mode":"copy"}: code

```
export default (class C {}).name
```
