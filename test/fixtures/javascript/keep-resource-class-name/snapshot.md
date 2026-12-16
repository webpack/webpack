## tokenizes: tokens

```
{[0,1] name[3,8] name[9,12] =[13,14] class[15,20] {[21,22] name[25,31] [[32,33] name[33,39] .[39,40] name[40,47] ][47,48] ([48,49] )[49,50] {[51,52] }[52,53] }[55,56] ;[56,57] name[59,66] .[66,67] name[67,70] ([70,71] name[71,74] .[74,75] name[75,79] )[79,80] ;[80,81] }[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: BlockStatement[0,83]
    body[0]: VariableDeclaration[3,57] kind="using"
      declarations: VariableDeclarator[9,56]
        id: Identifier[9,12] name="cls"
        init: ClassExpression[15,56]
          body: ClassBody[21,56]
            body: MethodDefinition[25,53] computed static kind="method"
              key: MemberExpression[33,47]
                object: Identifier[33,39] name="Symbol"
                property: Identifier[40,47] name="dispose"
              value: FunctionExpression[48,53]
                body: BlockStatement[51,53]
    body[1]: ExpressionStatement[59,81]
      expression: CallExpression[59,80]
        callee: MemberExpression[59,70]
          object: Identifier[59,66] name="console"
          property: Identifier[67,70] name="log"
        arguments: MemberExpression[71,79]
          object: Identifier[71,74] name="cls"
          property: Identifier[75,79] name="name"
```

## prints {"mode":"beautify"}: code

```
{
  using cls =
    class {
      static [Symbol.dispose]() {}
    };
  console.log(cls.name);
}
```

## prints {"mode":"minify"}: code

```
{using cls=class{static[Symbol.dispose](){}};console.log(cls.name)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"keep_fnames":true,"keep_classnames":true}: code

```
{using cls=class{static[Symbol.dispose](){}};console.log(cls.name)}
```

## prints {"mode":"copy"}: code

```
{
	using cls = class {
		static [Symbol.dispose]() {}
	};
	console.log(cls.name);
}

```
