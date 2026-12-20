## tokenizes: tokens

```
name[0,13] ([13,14] name[17,25] .[25,26] name[26,38] .[38,39] name[39,42] ([42,43] name[43,61] ?.[61,63] name[63,82] )[82,83] ?.[88,90] name[90,100] ,[100,101] )[102,103] ;[103,104] name[106,127] ?.[127,129] ([129,130] name[133,141] .[141,142] name[142,154] .[154,155] name[155,158] ([158,159] name[159,177] ?.[177,179] name[179,198] )[198,199] ?.[204,206] name[206,216] ,[216,217] )[218,219] ;[219,220] new[222,225] name[226,239] ([239,240] name[243,251] .[251,252] name[252,264] .[264,265] name[265,268] ([268,269] name[269,287] ?.[287,289] name[289,308] )[308,309] ?.[314,316] name[316,326] ,[326,327] )[328,329] ;[329,330] end=331
```

## parses: tree

```
Program[0,331] sourceType="module"
  body[0]: ExpressionStatement[0,104]
    expression: CallExpression[0,103]
      callee: Identifier[0,13] name="callExprssion"
      arguments: ChainExpression[17,100]
        expression: MemberExpression[17,100] optional
          object: CallExpression[17,83]
            callee: MemberExpression[17,42]
              object: MemberExpression[17,38]
                object: Identifier[17,25] name="instance"
                property: Identifier[26,38] name="capabilities"
              property: Identifier[39,42] name="get"
            arguments: ChainExpression[43,82]
              expression: MemberExpression[43,82] optional
                object: Identifier[43,61] name="TerminalCapability"
                property: Identifier[63,82] name="PromptTypeDetection"
          property: Identifier[90,100] name="promptType"
  body[1]: ExpressionStatement[106,220]
    expression: ChainExpression[106,219]
      expression: CallExpression[106,219] optional
        callee: Identifier[106,127] name="optionalCallExprssion"
        arguments: ChainExpression[133,216]
          expression: MemberExpression[133,216] optional
            object: CallExpression[133,199]
              callee: MemberExpression[133,158]
                object: MemberExpression[133,154]
                  object: Identifier[133,141] name="instance"
                  property: Identifier[142,154] name="capabilities"
                property: Identifier[155,158] name="get"
              arguments: ChainExpression[159,198]
                expression: MemberExpression[159,198] optional
                  object: Identifier[159,177] name="TerminalCapability"
                  property: Identifier[179,198] name="PromptTypeDetection"
            property: Identifier[206,216] name="promptType"
  body[2]: ExpressionStatement[222,330]
    expression: NewExpression[222,329]
      callee: Identifier[226,239] name="NewExpression"
      arguments: ChainExpression[243,326]
        expression: MemberExpression[243,326] optional
          object: CallExpression[243,309]
            callee: MemberExpression[243,268]
              object: MemberExpression[243,264]
                object: Identifier[243,251] name="instance"
                property: Identifier[252,264] name="capabilities"
              property: Identifier[265,268] name="get"
            arguments: ChainExpression[269,308]
              expression: MemberExpression[269,308] optional
                object: Identifier[269,287] name="TerminalCapability"
                property: Identifier[289,308] name="PromptTypeDetection"
          property: Identifier[316,326] name="promptType"
```

## prints {"mode":"beautify"}: code

```
callExprssion(
  instance.capabilities.get(TerminalCapability?.PromptTypeDetection)?.promptType
);

optionalCallExprssion?.(
  instance.capabilities.get(TerminalCapability?.PromptTypeDetection)?.promptType
);

new NewExpression(
  instance.capabilities.get(TerminalCapability?.PromptTypeDetection)?.promptType
);
```

## prints {"mode":"minify"}: code

```
callExprssion(instance.capabilities.get(TerminalCapability?.PromptTypeDetection)?.promptType);optionalCallExprssion?.(instance.capabilities.get(TerminalCapability?.PromptTypeDetection)?.promptType);new NewExpression(instance.capabilities.get(TerminalCapability?.PromptTypeDetection)?.promptType);
```

## prints {"mode":"copy"}: code

```
callExprssion(
  instance.capabilities.get(TerminalCapability?.PromptTypeDetection)
    ?.promptType,
);

optionalCallExprssion?.(
  instance.capabilities.get(TerminalCapability?.PromptTypeDetection)
    ?.promptType,
);

new NewExpression(
  instance.capabilities.get(TerminalCapability?.PromptTypeDetection)
    ?.promptType,
);

```
