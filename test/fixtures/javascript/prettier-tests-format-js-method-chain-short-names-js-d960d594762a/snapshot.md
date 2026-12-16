## tokenizes: tokens

```
const[0,5] name[6,16] =[17,18] name[19,21] .[24,25] name[25,36] ([36,37] name[37,43] )[43,44] .[47,48] name[48,54] ([54,55] name[55,56] =>[57,59] name[60,77] .[77,78] name[78,82] ([82,83] name[83,84] )[84,85] )[85,86] .[89,90] name[90,93] ([93,94] name[94,95] =>[96,98] name[99,103] .[103,104] name[104,108] ([108,109] name[109,115] ,[115,116] name[117,118] )[118,119] )[119,120] ;[120,121] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body: VariableDeclaration[0,121] kind="const"
    declarations: VariableDeclarator[6,120]
      id: Identifier[6,16] name="svgJsFiles"
      init: CallExpression[19,120]
        callee: MemberExpression[19,93]
          object: CallExpression[19,86]
            callee: MemberExpression[19,54]
              object: CallExpression[19,44]
                callee: MemberExpression[19,36]
                  object: Identifier[19,21] name="fs"
                  property: Identifier[25,36] name="readdirSync"
                arguments: Identifier[37,43] name="svgDir"
              property: Identifier[48,54] name="filter"
            arguments: ArrowFunctionExpression[55,85] expression
              params: Identifier[55,56] name="f"
              body: CallExpression[60,85]
                callee: MemberExpression[60,82]
                  object: Identifier[60,77] name="svgJsFileExtRegex"
                  property: Identifier[78,82] name="test"
                arguments: Identifier[83,84] name="f"
          property: Identifier[90,93] name="map"
        arguments: ArrowFunctionExpression[94,119] expression
          params: Identifier[94,95] name="f"
          body: CallExpression[99,119]
            callee: MemberExpression[99,108]
              object: Identifier[99,103] name="path"
              property: Identifier[104,108] name="join"
            arguments[0]: Identifier[109,115] name="svgDir"
            arguments[1]: Identifier[117,118] name="f"
```

## prints {"mode":"beautify"}: code

```
const svgJsFiles =
  fs.readdirSync(svgDir).filter((f) => svgJsFileExtRegex.test(f)).map(
    (f) => path.join(svgDir, f)
  );
```

## prints {"mode":"minify"}: code

```
const svgJsFiles=fs.readdirSync(svgDir).filter(f=>svgJsFileExtRegex.test(f)).map(f=>path.join(svgDir,f));
```

## prints {"mode":"copy"}: code

```
const svgJsFiles = fs
  .readdirSync(svgDir)
  .filter(f => svgJsFileExtRegex.test(f))
  .map(f => path.join(svgDir, f));

```
