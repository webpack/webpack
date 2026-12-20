## tokenizes: tokens

```
function[0,8] name[9,33] ([33,34] name[34,43] ,[43,44] name[45,49] )[49,50] {[51,52] return[55,61] name[62,71] .[71,72] name[72,76] ([76,77] ([77,78] name[78,86] )[86,87] =>[88,90] name[91,99] .[99,100] name[100,112] ?.[112,114] name[114,122] ([122,123] name[123,134] )[134,135] ,[135,136] )[139,140] ;[140,141] return[144,150] name[151,160] .[160,161] name[161,165] ([165,166] ([166,167] name[167,175] )[175,176] =>[177,179] name[179,187] .[187,188] name[188,200] .[200,201] name[201,209] ([209,210] name[210,221] )[221,222] ,[222,223] )[226,227] ;[227,228] }[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body: FunctionDeclaration[0,230]
    id: Identifier[9,33] name="getLanguageByInterpreter"
    params[0]: Identifier[34,43] name="languages"
    params[1]: Identifier[45,49] name="file"
    body: BlockStatement[51,230]
      body[0]: ReturnStatement[55,141]
        argument: CallExpression[62,140]
          callee: MemberExpression[62,76]
            object: Identifier[62,71] name="languages"
            property: Identifier[72,76] name="find"
          arguments: ArrowFunctionExpression[77,135] expression
            params: Identifier[78,86] name="language"
            body: ChainExpression[91,135]
              expression: CallExpression[91,135]
                callee: MemberExpression[91,122] optional
                  object: MemberExpression[91,112]
                    object: Identifier[91,99] name="language"
                    property: Identifier[100,112] name="interpreters"
                  property: Identifier[114,122] name="includes"
                arguments: Identifier[123,134] name="interpreter"
      body[1]: ReturnStatement[144,228]
        argument: CallExpression[151,227]
          callee: MemberExpression[151,165]
            object: Identifier[151,160] name="languages"
            property: Identifier[161,165] name="find"
          arguments: ArrowFunctionExpression[166,222] expression
            params: Identifier[167,175] name="language"
            body: CallExpression[179,222]
              callee: MemberExpression[179,209]
                object: MemberExpression[179,200]
                  object: Identifier[179,187] name="language"
                  property: Identifier[188,200] name="interpreters"
                property: Identifier[201,209] name="includes"
              arguments: Identifier[210,221] name="interpreter"
```

## prints {"mode":"beautify"}: code

```
function getLanguageByInterpreter(languages, file) {
  return languages.find(
    (language) => language.interpreters?.includes(interpreter)
  );
  return languages.find(
    (language) => language.interpreters.includes(interpreter)
  );
}
```

## prints {"mode":"minify"}: code

```
function getLanguageByInterpreter(languages,file){return languages.find(language=>language.interpreters?.includes(interpreter));return languages.find(language=>language.interpreters.includes(interpreter))}
```

## prints {"mode":"copy"}: code

```
function getLanguageByInterpreter(languages, file) {
  return languages.find((language) => language.interpreters?.includes(interpreter),
  );
  return languages.find((language) =>language.interpreters.includes(interpreter),
  );
}

```
