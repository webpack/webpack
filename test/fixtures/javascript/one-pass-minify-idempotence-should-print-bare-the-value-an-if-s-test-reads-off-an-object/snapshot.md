## tokenizes: tokens

```
if[0,2] ([2,3] {[3,4] name[4,5] :[5,6] name[6,7] ([7,8] )[8,9] }[9,10] .[10,11] name[11,12] )[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: IfStatement[0,14]
    test: MemberExpression[3,12]
      object: ObjectExpression[3,10]
        properties: Property[4,9] kind="init"
          key: Identifier[4,5] name="a"
          value: CallExpression[6,9]
            callee: Identifier[6,7] name="f"
      property: Identifier[11,12] name="a"
    consequent: EmptyStatement[13,14]
```

## prints {"mode":"beautify"}: code

```
if ({ a: f() }.a) ;
```

## prints {"mode":"minify"}: code

```
if({a:f()}.a);
```

## prints {"mode":"copy"}: code

```
if({a:f()}.a);
```
