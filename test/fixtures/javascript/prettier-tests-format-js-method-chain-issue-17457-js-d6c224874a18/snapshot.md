## tokenizes: tokens

```
name[0,1] .[1,2] name[2,5] ([5,6] name[6,7] )[7,8] ?.[8,10] name[10,17] ([17,18] {[18,19] name[20,31] :[31,32] name[35,36] .[36,37] name[37,61] .[61,62] name[62,80] }[81,82] )[82,83] ;[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: ExpressionStatement[0,84]
    expression: ChainExpression[0,83]
      expression: CallExpression[0,83]
        callee: MemberExpression[0,17] optional
          object: CallExpression[0,8]
            callee: MemberExpression[0,5]
              object: Identifier[0,1] name="s"
              property: Identifier[2,5] name="get"
            arguments: Identifier[6,7] name="u"
          property: Identifier[10,17] name="trigger"
        arguments: ObjectExpression[18,82]
          properties: Property[20,80] kind="init"
            key: Identifier[20,31] name="triggerKind"
            value: MemberExpression[35,80]
              object: MemberExpression[35,61]
                object: Identifier[35,36] name="y"
                property: Identifier[37,61] name="SignatureHelpTriggerKind"
              property: Identifier[62,80] name="InvokeFooBarBaz123"
```

## prints {"mode":"beautify"}: code

```
s.get(u)?.trigger(
  { triggerKind: y.SignatureHelpTriggerKind.InvokeFooBarBaz123 }
);
```

## prints {"mode":"minify"}: code

```
s.get(u)?.trigger({triggerKind:y.SignatureHelpTriggerKind.InvokeFooBarBaz123});
```

## prints {"mode":"copy"}: code

```
s.get(u)?.trigger({ triggerKind:   y.SignatureHelpTriggerKind.InvokeFooBarBaz123 });

```
