## tokenizes: tokens

```
const[0,5] name[6,17] =[18,19] new[20,23] name[24,35] ([35,36] name[39,45] .[45,46] name[46,55] ?[56,57] name[58,65] .[65,66] name[66,72] :[73,74] name[75,82] .[82,83] name[83,89] )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body: VariableDeclaration[0,92] kind="const"
    declarations: VariableDeclarator[6,91]
      id: Identifier[6,17] name="testConsole"
      init: NewExpression[20,91]
        callee: Identifier[24,35] name="TestConsole"
        arguments: ConditionalExpression[39,89]
          test: MemberExpression[39,55]
            object: Identifier[39,45] name="config"
            property: Identifier[46,55] name="useStderr"
          consequent: MemberExpression[58,72]
            object: Identifier[58,65] name="process"
            property: Identifier[66,72] name="stderr"
          alternate: MemberExpression[75,89]
            object: Identifier[75,82] name="process"
            property: Identifier[83,89] name="stdout"
```

## prints {"mode":"beautify"}: code

```
const testConsole =
  new TestConsole(config.useStderr ? process.stderr : process.stdout);
```

## prints {"mode":"minify"}: code

```
const testConsole=new TestConsole(config.useStderr?process.stderr:process.stdout);
```

## prints {"mode":"copy"}: code

```
const testConsole = new TestConsole(
  config.useStderr ? process.stderr : process.stdout
);

```
