## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,13] .[13,14] name[14,18] )[18,19] {[20,21] case[23,27] name[28,57] .[57,58] name[58,85] :[85,86] {[87,88] name[91,94] .[94,95] name[95,103] ([103,104] string[104,131|105,130]="errorInvalidConfiguration" ,[131,132] string[133,216|134,215]="Unable to write into settings. Correct errors/warnings in the file and try again." )[216,217] ;[217,218] }[220,221] ;[221,222] }[223,224] end=225
```

## parses: tree

```
Program[0,225] sourceType="module"
  body: SwitchStatement[0,224]
    discriminant: MemberExpression[8,18]
      object: Identifier[8,13] name="error"
      property: Identifier[14,18] name="code"
    cases: SwitchCase[23,222]
      test: MemberExpression[28,85]
        object: Identifier[28,57] name="ConfigurationEditingErrorCode"
        property: Identifier[58,85] name="ERROR_INVALID_CONFIGURATION"
      consequent[0]: BlockStatement[87,221]
        body: ExpressionStatement[91,218]
          expression: CallExpression[91,217]
            callee: MemberExpression[91,103]
              object: Identifier[91,94] name="nls"
              property: Identifier[95,103] name="localize"
            arguments[0]: Literal[104,131] value="errorInvalidConfiguration" raw="'errorInvalidConfiguration'"
            arguments[1]: Literal[133,216] value="Unable to write into settings. Correct errors/warnings in the file and try again." raw="\"Unable to write into settings. Correct errors/warnings in the file and try again.\""
      consequent[1]: EmptyStatement[221,222]
```

## prints {"mode":"beautify"}: code

```
switch (error.code) {
  case ConfigurationEditingErrorCode.ERROR_INVALID_CONFIGURATION:
    {
      nls.localize(
        "errorInvalidConfiguration",
        "Unable to write into settings. Correct errors/warnings in the file and try again."
      );
    }
    ;
}
```

## prints {"mode":"minify"}: code

```
switch(error.code){case ConfigurationEditingErrorCode.ERROR_INVALID_CONFIGURATION:{nls.localize("errorInvalidConfiguration","Unable to write into settings. Correct errors/warnings in the file and try again.")}}
```

## prints {"mode":"copy"}: code

```
switch (error.code) {
	case ConfigurationEditingErrorCode.ERROR_INVALID_CONFIGURATION: {
		nls.localize('errorInvalidConfiguration', "Unable to write into settings. Correct errors/warnings in the file and try again.");
	};
}

```
