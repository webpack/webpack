## tokenizes: tokens

```
enter:paragraph[0,95] enter:chunk-text[0,94] enter:strong[0,13] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] enter:attention-sequence[11,13] exit:attention-sequence[11,13] exit:strong[0,13] enter:data[13,19] exit:data[13,19] enter:code-text[19,25] enter:code-text-sequence[19,20] exit:code-text-sequence[19,20] enter:code-text-data[20,24] exit:code-text-data[20,24] enter:code-text-sequence[24,25] exit:code-text-sequence[24,25] exit:code-text[19,25] enter:data[25,30] exit:data[25,30] enter:code-text[30,36] enter:code-text-sequence[30,31] exit:code-text-sequence[30,31] enter:code-text-data[31,35] exit:code-text-data[31,35] enter:code-text-sequence[35,36] exit:code-text-sequence[35,36] exit:code-text[30,36] enter:data[36,43] exit:data[36,43] enter:code-text[43,49] enter:code-text-sequence[43,44] exit:code-text-sequence[43,44] enter:code-text-data[44,48] exit:code-text-data[44,48] enter:code-text-sequence[48,49] exit:code-text-sequence[48,49] exit:code-text[43,49] enter:data[49,55] exit:data[49,55] enter:code-text[55,61] enter:code-text-sequence[55,56] exit:code-text-sequence[55,56] enter:code-text-data[56,60] exit:code-text-data[56,60] enter:code-text-sequence[60,61] exit:code-text-sequence[60,61] exit:code-text[55,61] enter:data[61,94] exit:data[61,94] exit:chunk-text[0,94] exit:paragraph[0,95] enter:line-ending-blank[95,96] exit:line-ending-blank[95,96] enter:paragraph[96,380] enter:chunk-text[96,379] enter:strong[96,128] enter:attention-sequence[96,98] exit:attention-sequence[96,98] enter:chunk-text[98,126] enter:data[98,126] exit:data[98,126] exit:chunk-text[98,126] enter:attention-sequence[126,128] exit:attention-sequence[126,128] exit:strong[96,128] enter:data[128,141] exit:data[128,141] enter:code-text[141,161] enter:code-text-sequence[141,142] exit:code-text-sequence[141,142] enter:code-text-data[142,160] exit:code-text-data[142,160] enter:code-text-sequence[160,161] exit:code-text-sequence[160,161] exit:code-text[141,161] enter:data[161,215] exit:data[161,215] enter:code-text[215,223] enter:code-text-sequence[215,216] exit:code-text-sequence[215,216] enter:code-text-data[216,222] exit:code-text-data[216,222] enter:code-text-sequence[222,223] exit:code-text-sequence[222,223] exit:code-text[215,223] enter:data[223,228] exit:data[223,228] enter:code-text[228,239] enter:code-text-sequence[228,229] exit:code-text-sequence[228,229] enter:code-text-data[229,238] exit:code-text-data[229,238] enter:code-text-sequence[238,239] exit:code-text-sequence[238,239] exit:code-text[228,239] enter:data[239,257] exit:data[239,257] enter:code-text[257,270] enter:code-text-sequence[257,258] exit:code-text-sequence[257,258] enter:code-text-data[258,269] exit:code-text-data[258,269] enter:code-text-sequence[269,270] exit:code-text-sequence[269,270] exit:code-text[257,270] enter:data[270,274] exit:data[270,274] enter:code-text[274,282] enter:code-text-sequence[274,275] exit:code-text-sequence[274,275] enter:code-text-data[275,281] exit:code-text-data[275,281] enter:code-text-sequence[281,282] exit:code-text-sequence[281,282] exit:code-text[274,282] enter:data[282,299] exit:data[282,299] enter:code-text[299,312] enter:code-text-sequence[299,300] exit:code-text-sequence[299,300] enter:code-text-data[300,311] exit:code-text-data[300,311] enter:code-text-sequence[311,312] exit:code-text-sequence[311,312] exit:code-text[299,312] enter:data[312,314] exit:data[312,314] enter:code-text[314,327] enter:code-text-sequence[314,315] exit:code-text-sequence[314,315] enter:code-text-data[315,326] exit:code-text-data[315,326] enter:code-text-sequence[326,327] exit:code-text-sequence[326,327] exit:code-text[314,327] enter:data[327,329] exit:data[327,329] enter:code-text[329,339] enter:code-text-sequence[329,330] exit:code-text-sequence[329,330] enter:code-text-data[330,338] exit:code-text-data[330,338] enter:code-text-sequence[338,339] exit:code-text-sequence[338,339] exit:code-text[329,339] enter:data[339,341] exit:data[339,341] enter:code-text[341,355] enter:code-text-sequence[341,342] exit:code-text-sequence[341,342] enter:code-text-data[342,354] exit:code-text-data[342,354] enter:code-text-sequence[354,355] exit:code-text-sequence[354,355] exit:code-text[341,355] enter:data[355,357] exit:data[355,357] enter:code-text[357,378] enter:code-text-sequence[357,358] exit:code-text-sequence[357,358] enter:code-text-data[358,377] exit:code-text-data[358,377] enter:code-text-sequence[377,378] exit:code-text-sequence[377,378] exit:code-text[357,378] enter:data[378,379] exit:data[378,379] exit:chunk-text[96,379] exit:paragraph[96,380] end=380
```

## parses: tree

```
Root[0,380]
  children[0]: Paragraph[0,95]
    children[0]: Strong[0,13]
      children: Text[2,11] value="Uses $FOO"
    children[1]: Text[13,19] value=" from "
    children[2]: InlineCode[19,25] value="a.sh"
    children[3]: Text[25,30] value=" and "
    children[4]: InlineCode[30,36] value="b.sh"
    children[5]: Text[36,43] value=", plus "
    children[6]: InlineCode[43,49] value="$BAR"
    children[7]: Text[49,55] value=" from "
    children[8]: InlineCode[55,61] value="c.sh"
    children[9]: Text[61,94] value=", before anything else runs here."
  children[1]: Paragraph[96,380]
    children[0]: Strong[96,128]
      children: Text[98,126] value="Sourced-from-$DOTFILES files"
    children[1]: Text[128,141] value=" - listed in "
    children[2]: InlineCode[141,161] value=".stow-local-ignore"
    children[3]: Text[161,193] value=". They live only inside the repo"
    children[4]: Text[193,194] value="\n"
    children[5]: Text[194,215] value="and are pulled in by "
    children[6]: InlineCode[215,223] value=".zshrc"
    children[7]: Text[223,228] value=" via "
    children[8]: InlineCode[228,239] value="$DOTFILES"
    children[9]: Text[239,257] value=" (which is set to "
    children[10]: InlineCode[257,270] value="~/.dotfiles"
    children[11]: Text[270,274] value=" in "
    children[12]: InlineCode[274,282] value=".zshrc"
    children[13]: Text[282,288] value="). Key"
    children[14]: Text[288,289] value="\n"
    children[15]: Text[289,299] value="examples: "
    children[16]: InlineCode[299,312] value="exports.zsh"
    children[17]: Text[312,314] value=", "
    children[18]: InlineCode[314,327] value="aliases.zsh"
    children[19]: Text[327,329] value=", "
    children[20]: InlineCode[329,339] value="dirs.zsh"
    children[21]: Text[339,341] value=", "
    children[22]: InlineCode[341,355] value="completions/"
    children[23]: Text[355,357] value=", "
    children[24]: InlineCode[357,378] value="_plugins/loader.zsh"
    children[25]: Text[378,379] value="."
```

## prints {"mode":"beautify"}: code

```
**Uses $FOO** from `a.sh` and `b.sh`, plus `$BAR` from `c.sh`, before anything else runs here.

**Sourced-from-$DOTFILES files** - listed in `.stow-local-ignore`. They live only inside the repo
and are pulled in by `.zshrc` via `$DOTFILES` (which is set to `~/.dotfiles` in `.zshrc`). Key
examples: `exports.zsh`, `aliases.zsh`, `dirs.zsh`, `completions/`, `_plugins/loader.zsh`.
```

## prints {"mode":"copy"}: code

```
**Uses $FOO** from `a.sh` and `b.sh`, plus `$BAR` from `c.sh`, before anything else runs here.

**Sourced-from-$DOTFILES files** - listed in `.stow-local-ignore`. They live only inside the repo
and are pulled in by `.zshrc` via `$DOTFILES` (which is set to `~/.dotfiles` in `.zshrc`). Key
examples: `exports.zsh`, `aliases.zsh`, `dirs.zsh`, `completions/`, `_plugins/loader.zsh`.

```
